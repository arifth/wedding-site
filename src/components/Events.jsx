import { useState } from 'react'
import useReveal from '../hooks/useReveal.js'

const events = [
  { key: 'akad', tab: 'Akad Nikah', time: '08.00 WIB', place: 'Masjid Al-Ikhlas, Jl. Contoh No. 1' },
  { key: 'resepsi', tab: 'Resepsi', time: '11.00 WIB - selesai', place: 'Gedung Serbaguna, Jl. Contoh No. 2' },
]

export default function Events() {
  const ref = useReveal()
  const [active, setActive] = useState('akad')
  const ev = events.find((e) => e.key === active)
  return (
    <section className="section" ref={ref}>
      <p data-reveal className="eyebrow">Save The Date</p>
      <h2 data-reveal className="title">Sabtu, 17 Desember 2026</h2>
      <div data-reveal className="tabs" role="tablist">
        {events.map((e) => (
          <button key={e.key} role="tab" aria-selected={e.key === active}
            className={e.key === active ? 'tab on' : 'tab'} onClick={() => setActive(e.key)}>
            {e.tab}
          </button>
        ))}
      </div>
      <article data-reveal className="card">
        <h3>{ev.tab}</h3>
        <p>{ev.time}</p>
        <p className="small">{ev.place}</p>
        <a className="btn btn-dark" href="https://maps.google.com" target="_blank" rel="noreferrer">Lihat Lokasi</a>
      </article>
    </section>
  )
}
