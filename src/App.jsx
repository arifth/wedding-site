import useSmoothScroll from './hooks/useSmoothScroll.js'
import Hero from './components/Hero.jsx'
import Greeting from './components/Greeting.jsx'
import Couple from './components/Couple.jsx'
import Events from './components/Events.jsx'
import Gallery from './components/Gallery.jsx'
import Rsvp from './components/Rsvp.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useSmoothScroll()
  return (
    <main className="page">
      <Hero />
      <Greeting />
      <Couple />
      <Events />
      <Gallery />
      <Rsvp />
      <Footer />
    </main>
  )
}
