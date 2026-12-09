import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

const items = inv.gallery
const PLACEHOLDERS = ['#3f7469', '#5b8f84', '#2f5a52', '#7aa89d']
const VISIBLE = 3 // cards shown in the stack, the rest are hidden behind
// Resting pose per depth: the cards behind the top one fan out, tilted and fading.
const POSES = [
  { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 },
  { x: -18, y: 6, rotation: -7, scale: 0.95, opacity: 0.6 },
  { x: 20, y: 12, rotation: 9, scale: 0.9, opacity: 0.35 },
]

export default function Gallery() {
  const ref = useReveal()
  const [order, setOrder] = useState(() => items.map((_, i) => i)) // order[0] is the top card
  const cards = useRef([])
  const drag = useRef(null)
  const busy = useRef(false)

  // Lay the stack out: each card sits a little lower and smaller than the one above it.
  useLayoutEffect(() => {
    order.forEach((idx, depth) => {
      const pose = POSES[Math.min(depth, VISIBLE - 1)]
      gsap.to(cards.current[idx], {
        ...pose,
        opacity: depth < VISIBLE ? pose.opacity : 0,
        zIndex: items.length - depth,
        duration: 0.6, ease: 'power3.out', overwrite: true,
        onComplete: () => { busy.current = false },
      })
    })
  }, [order])

  const down = (e, idx) => {
    if (busy.current || order[0] !== idx) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { idx, startX: e.clientX, t: performance.now(), dx: 0 }
    gsap.killTweensOf(cards.current[idx])
  }

  const move = (e) => {
    const d = drag.current
    if (!d) return
    d.dx = e.clientX - d.startX
    gsap.set(cards.current[d.idx], { x: d.dx, rotation: d.dx * 0.06 })
  }

  const up = (e) => {
    const d = drag.current
    if (!d) return
    drag.current = null
    const el = cards.current[d.idx]
    const width = el.offsetWidth
    const velocity = Math.abs(d.dx) / Math.max(performance.now() - d.t, 1) // px per ms
    if (Math.abs(d.dx) > width * 0.3 || (velocity > 0.5 && Math.abs(d.dx) > 40)) {
      const dir = d.dx > 0 ? 1 : -1
      busy.current = true
      gsap.to(el, {
        x: dir * window.innerWidth, rotation: dir * 20, opacity: 0, duration: 0.35, ease: 'power2.in',
        onComplete: () => {
          gsap.set(el, { x: 0, rotation: 0, opacity: 0 }) // reset before it goes to the back
          setOrder((o) => [...o.slice(1), o[0]])
        },
      })
    } else {
      gsap.to(el, { x: 0, rotation: 0, duration: 0.5, ease: 'elastic.out(1, 0.6)' })
    }
  }

  return (
    <section className="section deck-wrap" ref={ref}>
      <p data-reveal className="eyebrow">Galeri</p>
      <h2 data-reveal className="script title">Cerita Perjalanan Kami</h2>
      <div data-reveal className="deck">
        {items.map((it, idx) => (
          <div
            key={it.title}
            ref={(el) => (cards.current[idx] = el)}
            className="deck-card"
            style={{ backgroundColor: PLACEHOLDERS[idx % PLACEHOLDERS.length], backgroundImage: it.src ? `url(${it.src})` : undefined }}
            onPointerDown={(e) => down(e, idx)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            <div className="deck-caption">
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <p data-reveal className="deck-hint">Geser kartu ke kiri atau kanan</p>
    </section>
  )
}
