const URL_BASE = import.meta.env.VITE_SUPABASE_URL
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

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
}
