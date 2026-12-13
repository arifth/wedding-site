import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

export default function Couple() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      {inv.people.map((p, i) => (
        <div key={p.role} className="stack">
          {i === 1 && <p data-reveal className="script amp">&amp;</p>}
          <article data-reveal className="card">
            <p className="eyebrow">{p.role}</p>
            <h3 className="script">{p.name}</h3>
            <p className="small">{p.parents}</p>
          </article>
        </div>
      ))}
      <p data-reveal className="small couple-note">{inv.coupleNote}</p>
    </section>
  )
}
