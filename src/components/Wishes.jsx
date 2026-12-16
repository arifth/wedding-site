import { useCallback, useEffect, useState } from 'react'
import useReveal from '../hooks/useReveal.js'
import { RSVP_SUBMITTED_EVENT, fetchRsvps, isRsvpConfigured } from '../lib/rsvp.js'

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

// Guestbook: who confirmed, and what they wrote. Sits right above the closing "Terima Kasih".
export default function Wishes() {
  const ref = useReveal()
  const [items, setItems] = useState(null) // null = loading
  const [failed, setFailed] = useState(false)

  const load = useCallback(() => {
    fetchRsvps()
      .then((rows) => { setItems(rows); setFailed(false) })
      .catch(() => setFailed(true))
  }, [])

  useEffect(() => {
    if (!isRsvpConfigured) return
    load()
    window.addEventListener(RSVP_SUBMITTED_EVENT, load) // show a new RSVP right after it is sent
    return () => window.removeEventListener(RSVP_SUBMITTED_EVENT, load)
  }, [load])

  if (!isRsvpConfigured) return null

  return (
    <section className="section" ref={ref}>
      <p data-reveal className="eyebrow">Ucapan &amp; Doa</p>
      <h2 data-reveal className="title">Dari Para Tamu</h2>
      <div data-reveal className="wishes" data-lenis-prevent>
        {failed && !items && <p className="small">Ucapan belum dapat dimuat.</p>}
        {!failed && items === null && <p className="small">Memuat ucapan…</p>}
        {items?.length === 0 && <p className="small">Belum ada ucapan. Jadilah yang pertama!</p>}
        {items?.map((it) => (
          <article key={`${it.created_at}-${it.name}`} className="wish">
            <header>
              <strong className="wish-name">{it.name}</strong>
              <span className={it.attending ? 'badge badge-yes' : 'badge badge-no'}>
                {it.attending ? 'Hadir' : 'Tidak hadir'}
              </span>
            </header>
            {it.message && <p className="wish-msg">{it.message}</p>}
            <time className="wish-date" dateTime={it.created_at}>{formatDate(it.created_at)}</time>
          </article>
        ))}
      </div>
    </section>
  )
}
