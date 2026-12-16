// Supabase Edge Function: public guestbook feed (name, attendance, message) for the invitation site.
// Deploy: supabase functions deploy list-rsvps --project-ref <ref>
// Only exposes name, attending, message and created_at. Guest counts and `invited_as` stay private.
import { createClient } from 'npm:@supabase/supabase-js@2'

const ALLOWED = (Deno.env.get('ALLOWED_ORIGINS') ?? 'https://undangan.arifth.my.id,http://localhost:5173')
  .split(',').map((s) => s.trim())

function corsHeaders(origin: string | null) {
  const allow = origin && ALLOWED.includes(origin) ? origin : ALLOWED[0]
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    Vary: 'Origin',
  }
}

Deno.serve(async (req) => {
  const headers = { ...corsHeaders(req.headers.get('origin')), 'Content-Type': 'application/json' }
  const reply = (status: number, body: unknown, extra: Record<string, string> = {}) =>
    new Response(JSON.stringify(body), { status, headers: { ...headers, ...extra } })

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  if (req.method !== 'GET') return reply(405, { error: 'Method not allowed' })

  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data, error } = await supabase
    .from('rsvps')
    .select('name, attending, message, created_at')
    .eq('hidden', false)
    .order('created_at', { ascending: false })
    .limit(100)

  if (error) {
    console.error('rsvp list failed', error)
    return reply(500, { error: 'Gagal memuat ucapan.' })
  }
  return reply(200, { items: data }, { 'Cache-Control': 'public, max-age=30' })
})
