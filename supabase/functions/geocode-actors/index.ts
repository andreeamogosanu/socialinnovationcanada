import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GATEWAY_URL = 'https://connector-gateway.lovable.dev/google_maps';
const PLACEHOLDER = new Set(['national', 'canada', '']);

type Hit = {
  types?: string[];
  formatted_address?: string;
  address_components?: { long_name?: string; short_name?: string; types?: string[] }[];
  geometry?: { location?: { lat: number; lng: number } };
};

// Geocode actors to a precise location. Admin-only.
// Body: { batchSize?: 1-100, ids?: string[], force?: boolean }
// When ids are supplied those actors are re-geocoded even if they already have a location.
// Results that are country-level or outside Canada are never written.
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
  const GOOGLE_MAPS_API_KEY = Deno.env.get('GOOGLE_MAPS_API_KEY');
  const SUPABASE_URL = Deno.env.get('SUPABASE_URL');
  const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!LOVABLE_API_KEY || !GOOGLE_MAPS_API_KEY || !SUPABASE_URL || !SERVICE_KEY) {
    return new Response(JSON.stringify({ error: 'Missing configuration' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }

  // Admin check
  const authHeader = req.headers.get('Authorization') ?? '';
  const userClient = createClient(SUPABASE_URL, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: { user } } = await userClient.auth.getUser();
  if (!user) {
    return new Response(JSON.stringify({ error: 'Sign in required' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
  const admin = createClient(SUPABASE_URL, SERVICE_KEY);
  const { data: roleRow } = await admin.from('user_roles').select('role').eq('user_id', user.id).eq('role', 'admin').maybeSingle();
  if (!roleRow) {
    return new Response(JSON.stringify({ error: 'Admin access required' }), { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }

  const body = await req.json().catch(() => ({})) as { batchSize?: number; ids?: string[]; force?: boolean };
  const limit = Math.min(Math.max(1, body.batchSize ?? 60), 100);
  const ids = Array.isArray(body.ids) ? body.ids.filter((i) => typeof i === 'string').slice(0, 100) : [];

  let select = admin.from('actors').select('id, name, city, province, url');
  if (ids.length > 0) {
    select = select.in('id', ids);
  } else {
    select = select.is('latitude', null);
  }
  const { data: actors, error } = await select.eq('status', 'active').limit(limit);
  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }

  const geocode = async (query: string): Promise<Hit | null> => {
    const res = await fetch(`${GATEWAY_URL}/maps/api/geocode/json?address=${encodeURIComponent(query)}`, {
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        'X-Connection-Api-Key': GOOGLE_MAPS_API_KEY,
      },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.results?.[0] ?? null;
  };

  const isCountryLevel = (hit: Hit) => (hit.types ?? []).includes('country');
  const inCanada = (hit: Hit) => {
    const comps = hit.address_components ?? [];
    const country = comps.find((c) => (c.types ?? []).includes('country'));
    return (country?.long_name ?? '') === 'Canada';
  };
  const usable = (hit: Hit | null): hit is Hit => !!hit && !isCountryLevel(hit) && inCanada(hit);

  const results: { id: string; ok: boolean; resolution?: string; address?: string }[] = [];

  for (const a of actors ?? []) {
    const city = PLACEHOLDER.has(String(a.city ?? '').toLowerCase().trim()) ? '' : a.city;
    const prov = PLACEHOLDER.has(String(a.province ?? '').toLowerCase().trim()) ? '' : a.province;
    const primary = [a.name, city, prov, 'Canada'].filter(Boolean).join(', ');
    const domain = (() => {
      try {
        return new URL(String(a.url)).hostname.replace(/^www\./, '');
      } catch {
        return '';
      }
    })();

    let hit = await geocode(primary).catch(() => null);
    if (!usable(hit) && domain) {
      const retry = await geocode(`${a.name} ${domain}, Canada`).catch(() => null);
      if (usable(retry)) hit = retry;
    }

    if (!usable(hit)) {
      // No verifiable Canadian location: fall back to the actor's region on the map
      if (body.force) {
        await admin.from('actors').update({ latitude: null, longitude: null, address: '' }).eq('id', a.id);
      }
      results.push({ id: a.id, ok: false, resolution: hit ? 'outside-canada' : 'none' });
      continue;
    }

    const { lat, lng } = hit.geometry!.location;
    const address: string = hit.formatted_address ?? '';
    await admin.from('actors').update({ latitude: lat, longitude: lng, address }).eq('id', a.id);
    const streetish = (hit.types ?? []).some((t) =>
      t.includes('street_address') || t.includes('premise') || t.includes('route') ||
      t.includes('subpremise') || t.includes('establishment'));
    results.push({ id: a.id, ok: true, resolution: streetish ? 'street' : 'city', address });
    await new Promise((r) => setTimeout(r, 150));
  }

  const okCount = results.filter((r) => r.ok).length;
  return new Response(JSON.stringify({ processed: results.length, geocoded: okCount, results }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});
