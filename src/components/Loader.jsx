import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScriptName from './ScriptName.jsx'
import { invitation as inv } from '../data/invitation.js'

// Full-screen overlay. Fades out when `done` becomes true, then unmounts and calls onHidden.
export default function Loader({ done, onHidden }) {
  const ref = useRef(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (!done) return
    const tween = gsap.to(ref.current, {
      opacity: 0, duration: 0.6, ease: 'power2.out',
      onComplete: () => { setGone(true); onHidden?.() },
    })
    return () => tween.kill()
  }, [done, onHidden])

  if (gone) return null
  return (
    <div className="loader" ref={ref} role="status" aria-live="polite">
      <p className="script loader-title"><ScriptName text={inv.shortNames} /></p>
      <div className="loader-bar" aria-hidden="true"><span /></div>
      <p className="eyebrow">Memuat undangan</p>
    </div>
  )
}
