import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const admin = createClient(supabaseUrl, serviceKey);

  const url = new URL(req.url);
  const limit = parseInt(url.searchParams.get("limit") ?? "60", 10);
  const force = url.searchParams.get("force") === "1";

  let query = admin
    .from("actors")
    .select("id, name, url, status")
    .not("url", "is", null);

  if (!force) {
    // Only re-check rows older than 7 days (or never checked)
    const cutoff = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    query = query.or(`last_url_checked_at.is.null,last_url_checked_at.lt.${cutoff}`);
  }

  const { data: actors, error } = await query.limit(limit);

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  async function checkOne(a: { id: string; name: string; url: string; status: string }) {
    let status = 0;
    const tryFetch = async (method: "HEAD" | "GET") => {
      return await Promise.race([
        fetch(a.url, { method, redirect: "follow", headers: { "User-Agent": "EcosystemMapBot/1.0" } }),
        new Promise<Response>((_, rej) => setTimeout(() => rej(new Error("timeout")), 6000)),
      ]) as Response;
    };
    try {
      const res = await tryFetch("HEAD");
      status = res.status;
      if ([405, 403, 501].includes(status)) {
        const r2 = await tryFetch("GET");
        status = r2.status;
      }
    } catch {
      status = 0;
    }

    await admin
      .from("actors")
      .update({ last_url_check_status: status, last_url_checked_at: new Date().toISOString() })
      .eq("id", a.id);

    const isBroken = status === 0 || status === 404 || status === 410 || status >= 500;
    if (isBroken && a.status === "active") {
      const { data: existing } = await admin
        .from("suggestions")
        .select("id")
        .eq("kind", "broken_link")
        .eq("target_actor_id", a.id)
        .eq("status", "pending")
        .limit(1);

      if (!existing || existing.length === 0) {
        await admin.from("suggestions").insert({
          kind: "broken_link",
          target_actor_id: a.id,
          submitted_by: null,
          payload: { url: a.url, http_status: status, checked_at: new Date().toISOString() },
          note: `Automated check: ${a.name} returned HTTP ${status || "network error"}`,
        });
      }
      return { id: a.id, status, url: a.url, broken: true };
    }
    return { id: a.id, status, url: a.url, broken: false };
  }

  // Process in parallel batches of 10
  const results: Array<{ id: string; status: number; url: string; broken: boolean }> = [];
  const BATCH = 10;
  for (let i = 0; i < (actors?.length ?? 0); i += BATCH) {
    const chunk = (actors ?? []).slice(i, i + BATCH);
    const out = await Promise.all(chunk.map(checkOne));
    results.push(...out);
  }

  const flagged = results.filter(r => r.broken);
  return new Response(JSON.stringify({ checked: results.length, broken: flagged.length, flagged }), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
