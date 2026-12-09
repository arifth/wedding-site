import { useState } from 'react'
import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

export default function Events() {
  const ref = useReveal()
  const [active, setActive] = useState(inv.events[0].key)
  const ev = inv.events.find((e) => e.key === active)
  return (
    <section id="acara" className="section" ref={ref}>
      <p data-reveal className="eyebrow">Save The Date</p>
      <h2 data-reveal className="title">{inv.dateLong}</h2>
      <div data-reveal className="tabs" role="tablist">
        {inv.events.map((e) => (
          <button key={e.key} role="tab" aria-selected={e.key === active}
            className={e.key === active ? 'tab on' : 'tab'} onClick={() => setActive(e.key)}>
            {e.tab}
          </button>
        ))}
      </div>
      <article data-reveal className="card">
        <h3>{ev.tab}</h3>
        <p>{ev.date}</p>
        <p>{ev.time}</p>
        <p className="eyebrow">Bertempat di</p>
        <p><strong>{ev.venue}</strong></p>
        <p className="small">{ev.address}</p>
        <a className="btn btn-dark" href={ev.map} target="_blank" rel="noreferrer">Lihat Lokasi</a>
      </article>
    </section>
  )
}
