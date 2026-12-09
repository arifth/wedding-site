import { useState } from 'react'
import useReveal from '../hooks/useReveal.js'
import { invitation as inv } from '../data/invitation.js'

const { gift } = inv

// Copies text to the clipboard and shows "Tersalin" on the button for a moment.
function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Older browsers or non-HTTPS: fall back to a hidden textarea.
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <button type="button" className="btn btn-dark btn-sm" onClick={copy}>
      {copied ? 'Tersalin' : label}
    </button>
  )
}

export default function Gift() {
  const ref = useReveal()
  const { recipient, phone, lines } = gift.address
  const fullAddress = `${recipient} (${phone})\n${lines}`
  return (
    <section className="section" ref={ref}>
      <p data-reveal className="eyebrow">Amplop Digital</p>
      <h2 data-reveal className="title">Tanda Kasih</h2>
      <p data-reveal className="small">{gift.intro}</p>

      {gift.accounts.map((a) => (
        <article key={a.number} data-reveal className="card gift-card">
          <p className="gift-bank">{a.bank}</p>
          <p className="gift-number">{a.number}</p>
          <p className="small">a.n. {a.holder}</p>
          <CopyButton text={a.number} label="Salin Nomor Rekening" />
        </article>
      ))}

      <article data-reveal className="card gift-card">
        <p className="eyebrow">Kirim Kado</p>
        <p><strong>{recipient}</strong></p>
        <p className="small">{phone}</p>
        <p className="small">{lines}</p>
        <CopyButton text={fullAddress} label="Salin Alamat" />
      </article>
    </section>
  )
}
