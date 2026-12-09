import useReveal from '../hooks/useReveal.js'

export default function Gallery() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      <p data-reveal className="eyebrow">Galeri</p>
      <h2 data-reveal className="script title">Cerita Perjalanan Kami</h2>
      <div className="grid">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} data-reveal className="photo" aria-label={`Foto ${n}`} />
        ))}
      </div>
    </section>
  )
}
