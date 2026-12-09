import { invitation as inv } from '../data/invitation.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="script">Terima Kasih</p>
      <p className="small">{inv.thanks}</p>
      <p className="small">{inv.salamClosing}</p>
    </footer>
  )
}
