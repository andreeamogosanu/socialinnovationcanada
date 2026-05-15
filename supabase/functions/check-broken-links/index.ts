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

  const { data: actors, error } = await admin
    .from("actors")
    .select("id, name, url, status")
    .not("url", "is", null);

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  let checked = 0;
  let broken = 0;
  const flagged: { id: string; status: number; url: string }[] = [];

  for (const a of actors ?? []) {
    if (!a.url) continue;
    checked++;
    let status = 0;
    try {
      const res = await Promise.race([
        fetch(a.url, { method: "HEAD", redirect: "follow", headers: { "User-Agent": "EcosystemMapBot/1.0" } }),
        new Promise<Response>((_, rej) => setTimeout(() => rej(new Error("timeout")), 8000)),
      ]) as Response;
      status = res.status;
      // Some sites reject HEAD; retry with GET
      if (status === 405 || status === 403 || status === 501) {
        const r2 = await Promise.race([
          fetch(a.url, { method: "GET", redirect: "follow", headers: { "User-Agent": "EcosystemMapBot/1.0" } }),
          new Promise<Response>((_, rej) => setTimeout(() => rej(new Error("timeout")), 8000)),
        ]) as Response;
        status = r2.status;
      }
    } catch {
      status = 0; // network error / timeout
    }

    await admin
      .from("actors")
      .update({ last_url_check_status: status, last_url_checked_at: new Date().toISOString() })
      .eq("id", a.id);

    const isBroken = status === 0 || status === 404 || status === 410 || status >= 500;
    if (isBroken && a.status === "active") {
      broken++;
      flagged.push({ id: a.id, status, url: a.url });

      // Avoid duplicate pending suggestions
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
    }
  }

  return new Response(JSON.stringify({ checked, broken, flagged }), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
