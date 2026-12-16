// Supabase Edge Function: stores a guest's RSVP.
// Deploy: supabase functions deploy submit-rsvp --project-ref <ref>
// Optional secret: ALLOWED_ORIGINS="https://undangan.arifth.my.id,http://localhost:5173"
import { createClient } from 'npm:@supabase/supabase-js@2'

const ALLOWED = (Deno.env.get('ALLOWED_ORIGINS') ?? 'https://undangan.arifth.my.id,http://localhost:5173')
  .split(',').map((s) => s.trim())

function corsHeaders(origin: string | null) {
  const allow = origin && ALLOWED.includes(origin) ? origin : ALLOWED[0]
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  }
}

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : ''

Deno.serve(async (req) => {
  const headers = { ...corsHeaders(req.headers.get('origin')), 'Content-Type': 'application/json' }
  const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers })

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  if (req.method !== 'POST') return reply(405, { error: 'Method not allowed' })

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return reply(400, { error: 'Data tidak valid.' })
  }

  // Honeypot: real users never fill this hidden field, bots usually do. Pretend success.
  if (clean(body.website, 100)) return reply(200, { ok: true })

  const name = clean(body.name, 80)
  const guests = Number(body.guests ?? 1)
  const attending = body.attending
  // Keep line breaks in the message, drop other control characters.
  const message = typeof body.message === 'string'
    ? body.message.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, 500)
    : ''
  const invitedAs = clean(body.invitedAs, 60)

  if (!name) return reply(400, { error: 'Nama wajib diisi.' })
  if (!Number.isInteger(guests) || guests < 1 || guests > 10) return reply(400, { error: 'Jumlah tamu tidak valid.' })
  if (typeof attending !== 'boolean') return reply(400, { error: 'Status kehadiran tidak valid.' })

  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { error } = await supabase.from('rsvps').upsert(
    {
      name,
      guests: attending ? guests : 1,
      attending,
      message: message || null,
      invited_as: invitedAs || null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'name_key' },
  )

  if (error) {
    console.error('rsvp upsert failed', error)
    return reply(500, { error: 'Konfirmasi gagal disimpan. Silakan coba lagi.' })
  }
  return reply(200, { ok: true })
})
