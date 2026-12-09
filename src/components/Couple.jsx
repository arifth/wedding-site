import useReveal from '../hooks/useReveal.js'

const people = [
  { role: 'Mempelai Pria', name: 'Nama Pria', parents: 'Putra dari Bapak A & Ibu B' },
  { role: 'Mempelai Wanita', name: 'Nama Wanita', parents: 'Putri dari Bapak C & Ibu D' },
]

export default function Couple() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      {people.map((p) => (
        <article key={p.role} data-reveal className="card">
          <p className="eyebrow">{p.role}</p>
          <h3 className="script">{p.name}</h3>
          <p className="small">{p.parents}</p>
        </article>
      ))}
    </section>
  )
}
