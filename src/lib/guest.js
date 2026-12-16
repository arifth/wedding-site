// Guest name from the invitation link: https://undangan.arifth.my.id/?to=Budi+Santoso
// React escapes text, so the value is safe to render; we only trim, strip control characters and cap the length.
export function getGuestName() {
  const raw = new URLSearchParams(window.location.search).get('to') ?? ''
  const clean = raw.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60)
  return clean || null
}

export const guestName = getGuestName()
