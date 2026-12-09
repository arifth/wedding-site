import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero({ ready }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (!ready) {
      gsap.set(ref.current.querySelectorAll('[data-hero]'), { opacity: 0 }) // hidden until the loader is gone
      return
    }
    const ctx = gsap.context(() => {
      // Slide in from the side (alternating left/right) while fading in.
      gsap.fromTo(
        '[data-hero]',
        { x: (i) => (i % 2 === 0 ? -24 : 24), opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.2 },
      )
    }, ref)
    return () => ctx.revert()
  }, [ready])
  return (
    <header className="hero" ref={ref}>
      <p data-hero className="eyebrow">The Wedding Of</p>
      <h1 data-hero className="script">Nama &amp; Nama</h1>
      <p data-hero>Sabtu, 17 Desember 2026</p>
      <p data-hero className="small">Kami mengundang Anda untuk hadir dan memberikan doa restu.</p>
      <a data-hero className="btn btn-light" href="#rsvp">Buka Undangan</a>
    </header>
  )
}
