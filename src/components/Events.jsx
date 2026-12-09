import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

export default function Events() {
  const ref = useReveal()
  const [active, setActive] = useState(inv.events[0].key)
  const activeIndex = inv.events.findIndex((e) => e.key === active)
  const ev = inv.events[activeIndex]
  const pill = useRef(null)
  const body = useRef(null)
  const first = useRef(true)

  // Slide the white pill under the active tab and fade the card content in on every switch.
  useLayoutEffect(() => {
    const instant = first.current
    first.current = false
    gsap.to(pill.current, { xPercent: activeIndex * 100, duration: instant ? 0 : 0.45, ease: 'power3.out' })
    if (!instant) {
      gsap.fromTo(body.current.children,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.05, overwrite: true })
    }
  }, [activeIndex])

  const select = (key) => {
    if (key === active) return
    // Fade the old content out quickly, then swap.
    gsap.to(body.current.children, {
      opacity: 0, y: -8, duration: 0.18, ease: 'power1.in', overwrite: true,
      onComplete: () => setActive(key),
    })
  }

  return (
    <section id="acara" className="section section-full" ref={ref}>
      <p data-reveal className="eyebrow">Save The Date</p>
      <h2 data-reveal className="title">{inv.dateLong}</h2>
      <div data-reveal className="tabs" role="tablist" style={{ '--tab-count': inv.events.length }}>
        <span ref={pill} className="tab-pill" aria-hidden="true" />
        {inv.events.map((e) => (
          <button key={e.key} role="tab" aria-selected={e.key === active}
            className={e.key === active ? 'tab on' : 'tab'} onClick={() => select(e.key)}>
            {e.tab}
          </button>
        ))}
      </div>
      <article data-reveal className="card">
        <div ref={body} className="event-body">
          <h3>{ev.tab}</h3>
          <p>{ev.date}</p>
          <p>{ev.time}</p>
          <p className="eyebrow">Bertempat di</p>
          <p><strong>{ev.venue}</strong></p>
          <p className="small">{ev.address}</p>
          <a className="btn btn-dark" href={ev.map} target="_blank" rel="noreferrer">Lihat Lokasi</a>
        </div>
      </article>
    </section>
  )
}
