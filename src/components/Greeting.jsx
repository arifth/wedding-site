import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

export default function Greeting() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      <p data-reveal className="eyebrow">{inv.salam}</p>
      <h2 data-reveal className="title">{inv.opening}</h2>
      <p data-reveal>{inv.invite}</p>
    </section>
  )
}
