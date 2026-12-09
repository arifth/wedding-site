import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

// Optional personalised link: https://site/?to=Nama+Tamu
const guest = new URLSearchParams(window.location.search).get('to')?.trim()

export default function Greeting() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      {guest && <p data-reveal className="eyebrow">Kepada Yth.</p>}
      {guest && <h2 data-reveal className="script guest">{guest}</h2>}
      <p data-reveal className="eyebrow">{inv.salam}</p>
      <h2 data-reveal className="title">{inv.opening}</h2>
      <p data-reveal>{inv.invite}</p>
    </section>
  )
}
