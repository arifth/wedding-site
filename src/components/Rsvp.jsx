import { useState } from 'react'
import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

export default function Rsvp() {
  const ref = useReveal()
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    // TODO: wire to a backend or form service
    setSent(true)
  }
  return (
    <section id="rsvp" className="section" ref={ref}>
      <p data-reveal className="eyebrow">RSVP</p>
      <h2 data-reveal className="title">Konfirmasi Kehadiran</h2>
      <p data-reveal className="small">{inv.rsvpNote}</p>
      {sent ? (
        <p data-reveal className="card">Terima kasih atas konfirmasinya.</p>
      ) : (
        <form data-reveal className="card form" onSubmit={submit}>
          <label>Nama<input name="name" required /></label>
          <label>Jumlah Tamu
            <select name="guests" defaultValue="1">
              <option>1</option><option>2</option><option>3</option>
            </select>
          </label>
          <label>Kehadiran
            <select name="status" defaultValue="hadir">
              <option value="hadir">Hadir</option><option value="tidak">Tidak hadir</option>
            </select>
          </label>
          <label>Ucapan &amp; Doa<textarea name="message" rows="4" /></label>
          <button className="btn btn-dark" type="submit">Kirim</button>
        </form>
      )}
    </section>
  )
}
