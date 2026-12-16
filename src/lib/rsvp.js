// Keep only the origin (https://<ref>.supabase.co), so a value pasted with a path such as
// ".../functions/v1/submit-rsvp" or a trailing slash still produces correct function URLs.
const URL_BASE = (() => {
  try {
    return new URL(import.meta.env.VITE_SUPABASE_URL).origin
  } catch {
    return ''
  }
})()
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

export const RSVP_SUBMITTED_EVENT = 'rsvp:submitted'
export const isRsvpConfigured = Boolean(URL_BASE && ANON_KEY)

// Loads the public guestbook from the `list-rsvps` Edge Function: [{ name, attending, message, created_at }].
export async function fetchRsvps() {
  const res = await fetch(`${URL_BASE}/functions/v1/list-rsvps`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
  })
  if (!res.ok) throw new Error('Gagal memuat ucapan.')
  const body = await res.json()
  return body.items ?? []
}

// Sends the RSVP to the `submit-rsvp` Supabase Edge Function. Throws an Error with a user-facing message on failure.
export async function submitRsvp({ name, guests, attending, message, invitedAs, website }) {
  if (!URL_BASE || !ANON_KEY) throw new Error('Layanan konfirmasi belum dikonfigurasi.')
  let res
  try {
    res = await fetch(`${URL_BASE}/functions/v1/submit-rsvp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      body: JSON.stringify({ name, guests, attending, message, invitedAs, website }),
    })
  } catch {
    throw new Error('Tidak dapat terhubung. Periksa koneksi internet Anda lalu coba lagi.')
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || 'Konfirmasi gagal dikirim. Silakan coba lagi.')
  }
  window.dispatchEvent(new Event(RSVP_SUBMITTED_EVENT)) // lets the guestbook refresh
}
