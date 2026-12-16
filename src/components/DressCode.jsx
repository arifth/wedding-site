import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

const { guestDressCode: dc } = inv

export default function DressCode() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      <p data-reveal className="eyebrow">Guest Dress Code</p>
      <h2 data-reveal className="title">Busana Tamu</h2>

      <div data-reveal className="card dc-table">
        {dc.rows.map((r) => (
          <div key={r.who} className="dc-row">
            <p className="eyebrow">{r.who}</p>
            <p className="small">{r.text}</p>
          </div>
        ))}
      </div>

      <div data-reveal className="card">
        <p className="eyebrow">Guest Wedding Color Palette</p>
        <ul className="palette">
          {dc.palette.map((c) => (
            <li key={c.name}>
              <span className="swatch" style={{ background: c.hex }} />
              <span className="small">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <p data-reveal className="small">{dc.advice}</p>
      <p data-reveal className="small">{dc.avoid}</p>
    </section>
  )
}
