import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GATEWAY_URL = 'https://connector-gateway.lovable.dev/google_maps';

// Geocode actors that don't yet have a precise location, in small batches.
// Admin-only. Query: name + city + province + Canada via Google Geocoding API.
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

  const { batchSize = 60 } = await req.json().catch(() => ({}));
  const limit = Math.min(Math.max(1, batchSize), 100);

  const { data: actors, error } = await admin
    .from('actors')
    .select('id, name, city, province')
    .is('latitude', null)
    .eq('status', 'active')
    .limit(limit);
  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }

  const results: { id: string; ok: boolean; address?: string }[] = [];

  for (const a of actors ?? []) {
    const query = `${a.name}, ${a.city}, ${a.province}, Canada`;
    try {
      const res = await fetch(`${GATEWAY_URL}/maps/api/geocode/json?address=${encodeURIComponent(query)}`, {
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          'X-Connection-Api-Key': GOOGLE_MAPS_API_KEY,
        },
      });
      if (!res.ok) {
        results.push({ id: a.id, ok: false });
        continue;
      }
      const json = await res.json();
      const hit = json.results?.[0];
      if (!hit) {
        results.push({ id: a.id, ok: false });
        continue;
      }
      const { lat, lng } = hit.geometry.location;
      const address: string = hit.formatted_address ?? '';
      await admin.from('actors').update({ latitude: lat, longitude: lng, address }).eq('id', a.id);
      results.push({ id: a.id, ok: true, address });
      // small delay to be polite
      await new Promise(r => setTimeout(r, 150));
    } catch {
      results.push({ id: a.id, ok: false });
    }
  }

  const okCount = results.filter(r => r.ok).length;
  return new Response(JSON.stringify({ processed: results.length, geocoded: okCount, results }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});
