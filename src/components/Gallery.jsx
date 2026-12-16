import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

const items = inv.gallery
const PLACEHOLDERS = ['#3f7469', '#5b8f84', '#2f5a52', '#7aa89d']
const bgStyle = (it, idx) => ({
  backgroundColor: PLACEHOLDERS[idx % PLACEHOLDERS.length],
  backgroundImage: it.src ? `url(${it.src})` : undefined,
})

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

// Full-viewport view of one card. Grows from the card's rect, shrinks back on close.
function Expanded({ item, idx, rect, onClose }) {
  const ref = useRef(null)
  const closing = useRef(false)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: 16 },
        { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight, borderRadius: 0, duration: 0.7, ease: 'power3.inOut' })
      gsap.from('.expanded-ui', { opacity: 0, y: 12, duration: 0.5, delay: 0.5, stagger: 0.1 })
    }, ref)
    return () => ctx.revert()
  }, [rect])

  const close = () => {
    if (closing.current) return
    closing.current = true
    gsap.to('.expanded-ui', { opacity: 0, duration: 0.2 })
    gsap.to(ref.current, {
      top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: 16,
      duration: 0.6, ease: 'power3.inOut', onComplete: onClose,
    })
  }

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return createPortal(
    <div ref={ref} className="expanded" style={bgStyle(item, idx)} data-lenis-prevent role="dialog" aria-label={item.title}>
      {item.video && (
        <video className="deck-media" src={item.video} poster={item.src} autoPlay muted loop playsInline />
      )}
      <button className="icon-btn expanded-ui expanded-close" onClick={close} aria-label="Tutup">
        <CloseIcon />
      </button>
    </div>,
    document.body,
  )
}

const VISIBLE = 3 // cards shown in the stack, the rest are hidden behind
const INTRO_ROTATION = 8 // degrees the cards start rotated by before they settle
// Resting pose per depth: the top card is solid and in colour, the ones behind fan out in grey.
const POSES = [
  { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, filter: 'grayscale(0) brightness(1)' },
  { x: -8, y: 4, rotation: -4, scale: 0.95, opacity: 1, filter: 'grayscale(1) brightness(1.3)' },
  { x: 9, y: 8, rotation: 5, scale: 0.9, opacity: 1, filter: 'grayscale(1) brightness(1.15)' },
]

export default function Gallery() {
  const ref = useReveal()
  const [order, setOrder] = useState(() => items.map((_, i) => i)) // order[0] is the top card
  const cards = useRef([])
  const drag = useRef(null)
  const busy = useRef(false)
  const [expanded, setExpanded] = useState(null) // { idx, rect }

  useEffect(() => {
    document.body.style.overflow = expanded ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [expanded])

  const expand = () => {
    if (busy.current || drag.current) return
    const idx = order[0]
    setExpanded({ idx, rect: cards.current[idx].getBoundingClientRect() })
  }

  const deckRef = useRef(null)
  const orderRef = useRef(order)
  orderRef.current = order
  const entered = useRef(false)

  const poseOf = (depth) => {
    const pose = POSES[Math.min(depth, VISIBLE - 1)]
    return { ...pose, opacity: depth < VISIBLE ? pose.opacity : 0, zIndex: items.length - depth }
  }

  // Lay the stack out: each card sits a little lower and smaller than the one above it.
  const layout = (vars) => {
    orderRef.current.forEach((idx, depth) => {
      gsap.to(cards.current[idx], {
        ...poseOf(depth),
        duration: 0.6, ease: 'power3.out', overwrite: true,
        onComplete: () => { busy.current = false },
        ...(typeof vars === 'function' ? vars(depth) : vars),
      })
    })
  }

  // Intro: the stack starts slightly rotated and settles into its resting shape when it scrolls into view.
  useLayoutEffect(() => {
    orderRef.current.forEach((idx, depth) => {
      const pose = poseOf(depth)
      gsap.set(cards.current[idx], { ...pose, rotation: pose.rotation + INTRO_ROTATION })
    })
    const st = ScrollTrigger.create({
      trigger: deckRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        entered.current = true
        layout((depth) => ({ duration: 1.1, ease: 'power2.inOut', delay: (VISIBLE - 1 - Math.min(depth, VISIBLE - 1)) * 0.1 }))
      },
    })
    return () => st.kill()
  }, [])

  useLayoutEffect(() => {
    if (entered.current) layout()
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
    if (Math.abs(d.dx) < 6) { // a tap, not a swipe
      expand()
      return
    }
    const el = cards.current[d.idx]
    const width = el.offsetWidth
    const velocity = Math.abs(d.dx) / Math.max(performance.now() - d.t, 1) // px per ms
    if (Math.abs(d.dx) > width * 0.3 || (velocity > 0.5 && Math.abs(d.dx) > 40)) {
      const dir = d.dx > 0 ? 1 : -1
      busy.current = true
      gsap.to(el, {
        x: dir * window.innerWidth, rotation: dir * 20, duration: 0.35, ease: 'power2.in',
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
      <h2 data-reveal className="title story-title">Our Story</h2>
      <div data-reveal className="deck" ref={deckRef}>
        {items.map((it, idx) => (
          <div
            key={it.title}
            ref={(el) => (cards.current[idx] = el)}
            className="deck-card"
            style={bgStyle(it, idx)}
            onPointerDown={(e) => down(e, idx)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            {it.video && (
              <video className="deck-media" src={it.video} poster={it.src} muted playsInline preload="metadata" />
            )}
          </div>
        ))}
      </div>
      {expanded && (
        <Expanded item={items[expanded.idx]} idx={expanded.idx} rect={expanded.rect} onClose={() => setExpanded(null)} />
      )}
      <p data-reveal className="deck-hint">Geser kartu, ketuk untuk memperbesar</p>
    </section>
  )
}
