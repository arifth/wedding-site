import { useCallback, useEffect, useState } from 'react'
import useSmoothScroll from './hooks/useSmoothScroll.js'
import useFontsLoaded from './hooks/useFontsLoaded.js'
import Loader from './components/Loader.jsx'
import Hero from './components/Hero.jsx'
import Greeting from './components/Greeting.jsx'
import Couple from './components/Couple.jsx'
import Events from './components/Events.jsx'
import Gallery from './components/Gallery.jsx'
import Rsvp from './components/Rsvp.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useSmoothScroll()
  const fontsLoaded = useFontsLoaded()
  const [revealed, setRevealed] = useState(false)
  const onHidden = useCallback(() => setRevealed(true), [])
  useEffect(() => {
    document.body.style.overflow = revealed ? '' : 'hidden' // no scrolling behind the loader
  }, [revealed])
  return (
    <main className="page">
      <Loader done={fontsLoaded} onHidden={onHidden} />
      <Hero ready={revealed} />
      <Greeting />
      <Couple />
      <Events />
      <Gallery />
      <Rsvp />
      <Footer />
    </main>
  )
}
