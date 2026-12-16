import { useState } from 'react'
import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'
import { guestName } from '../lib/guest.js'
import { submitRsvp } from '../lib/rsvp.js'

export default function Rsvp() {
  const ref = useReveal()
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const attending = f.get('status') === 'hadir'
    setStatus('sending')
    setError('')
    try {
      await submitRsvp({
        name: f.get('name'),
        guests: Number(f.get('guests')),
        attending,
        message: f.get('message'),
        invitedAs: guestName,
        website: f.get('website'), // honeypot
      })
      setStatus('sent')
    } catch (err) {
      setError(err.message)
      setStatus('idle')
    }
  }

  return (
    <section id="rsvp" className="section" ref={ref}>
      <p data-reveal className="eyebrow">RSVP</p>
      <h2 data-reveal className="title">Konfirmasi Kehadiran</h2>
      <p data-reveal className="small">{inv.rsvpNote}</p>
      {status === 'sent' ? (
        <p data-reveal className="card" role="status">Terima kasih atas konfirmasinya.</p>
      ) : (
        <form data-reveal className="card form" onSubmit={submit}>
          <label>Nama<input name="name" required maxLength={80} defaultValue={guestName ?? ''} /></label>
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
          <label>Ucapan &amp; Doa<textarea name="message" rows="4" maxLength={500} /></label>
          {/* Honeypot field, hidden from people */}
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-dark" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Mengirim…' : 'Kirim'}
          </button>
        </form>
      )}
    </section>
  )
}
