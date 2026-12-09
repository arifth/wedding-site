import useReveal from '../hooks/useReveal.js'

export default function Greeting() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      <p data-reveal className="eyebrow">Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
      <h2 data-reveal className="title">Dengan memohon rahmat Allah SWT</h2>
      <p data-reveal>
        Kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri
        acara pernikahan kami.
      </p>
    </section>
  )
}
