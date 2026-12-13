import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

export default function Events() {
  const ref = useReveal()
  const [active, setActive] = useState(0)
  const pill = useRef(null)
  const bodies = useRef([])
  const first = useRef(true)

  // Slide the white pill under the active tab and fade the card content in on every switch.
  useLayoutEffect(() => {
    const instant = first.current
    first.current = false
    gsap.to(pill.current, { xPercent: active * 100, duration: instant ? 0 : 0.45, ease: 'power3.out' })
    if (!instant) {
      gsap.fromTo(bodies.current[active].children,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.05, overwrite: true })
    }
  }, [active])

  const select = (i) => {
    if (i === active) return
    // Fade the old content out quickly, then swap.
    gsap.to(bodies.current[active].children, {
      opacity: 0, y: -8, duration: 0.18, ease: 'power1.in', overwrite: true,
      onComplete: () => setActive(i),
    })
  }

  return (
    <section id="acara" className="section section-full" ref={ref}>
      <p data-reveal className="eyebrow">Save The Date</p>
      <h2 data-reveal className="title">{inv.dateLong}</h2>
      <div data-reveal className="tabs" role="tablist" style={{ '--tab-count': inv.events.length }}>
        <span ref={pill} className="tab-pill" aria-hidden="true" />
        {inv.events.map((e, i) => (
          <button key={e.key} role="tab" aria-selected={i === active}
            className={i === active ? 'tab on' : 'tab'} onClick={() => select(i)}>
            {e.tab}
          </button>
        ))}
      </div>
      {/* Every event is rendered in the same grid cell, so the card is as tall as the longest one. */}
      <article data-reveal className="card event-stack">
        {inv.events.map((ev, i) => (
          <div key={ev.key} ref={(el) => (bodies.current[i] = el)}
            className={i === active ? 'event-body' : 'event-body is-hidden'} aria-hidden={i !== active}>
            <h3>{ev.tab}</h3>
            <p>{ev.date}</p>
            <p>{ev.time}</p>
            <div className="dress-code">
              <p className="eyebrow">{inv.dressCode.title}</p>
              <p className="small">{inv.dressCode.note}</p>
              <p className="small"><strong>Dress code: {inv.dressCode.code}</strong> ({inv.dressCode.tip})</p>
            </div>
            <p className="eyebrow">Bertempat di</p>
            <p><strong>{ev.venue}</strong></p>
            <p className="small">{ev.address}</p>
            <a className="btn btn-dark" href={ev.map} target="_blank" rel="noreferrer" tabIndex={i === active ? 0 : -1}>
              Lihat Lokasi
            </a>
          </div>
        ))}
      </article>
    </section>
  )
}
