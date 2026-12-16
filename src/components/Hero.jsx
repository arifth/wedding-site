import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { invitation as inv } from '../data/invitation.js'
import ScriptName from './ScriptName.jsx'
import { guestName } from '../lib/guest.js'

export default function Hero({ ready, onOpen }) {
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
  const open = () => {
    gsap.to(ref.current, { opacity: 0, duration: 0.8, ease: 'power2.inOut', onComplete: onOpen })
  }
  return (
    <header className="hero" ref={ref}>
      <div className="hero-content">
        <p data-hero className="eyebrow">Akad &amp; Intimate Wedding</p>
        <h1 data-hero className="script"><ScriptName text={inv.shortNames} /></h1>
        <p data-hero>{inv.dateLong}</p>
        {guestName && (
          <div data-hero className="hero-guest">
            <p className="eyebrow">Kepada Yth.</p>
            <p className="hero-guest-name">{guestName}</p>
          </div>
        )}
        <p data-hero className="small">{inv.heroTagline}</p>
        <button data-hero className="btn btn-light" type="button" onClick={open} disabled={!ready}>Buka Undangan</button>
      </div>
    </header>
  )
}
