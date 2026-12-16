import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useSmoothScroll from './hooks/useSmoothScroll.js'
import useFontsLoaded from './hooks/useFontsLoaded.js'
import Loader from './components/Loader.jsx'
import Hero from './components/Hero.jsx'
import Greeting from './components/Greeting.jsx'
import Couple from './components/Couple.jsx'
import Events from './components/Events.jsx'
import DressCode from './components/DressCode.jsx'
import Gallery from './components/Gallery.jsx'
import Gift from './components/Gift.jsx'
import Rsvp from './components/Rsvp.jsx'
import Wishes from './components/Wishes.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useSmoothScroll()
  const fontsLoaded = useFontsLoaded()
  const [revealed, setRevealed] = useState(false)
  const onHidden = useCallback(() => setRevealed(true), [])
  const [opened, setOpened] = useState(false)
  const contentRef = useRef(null)
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden' // no scrolling behind the loader
  }, [opened])
  useEffect(() => {
    if (!opened) return
    window.scrollTo(0, 0)
    gsap.fromTo(contentRef.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' })
    ScrollTrigger.refresh()
  }, [opened])
  return (
    <main className="page">
      <Loader done={fontsLoaded} onHidden={onHidden} />
      {!opened && <Hero ready={revealed} onOpen={() => setOpened(true)} />}
      {opened && (
        <div ref={contentRef}>
          <Greeting />
          <Couple />
          <Events />
          <DressCode />
          <Gallery />
          <Rsvp />
          <Gift />
          <Wishes />
          <Footer />
        </div>
      )}
    </main>
  )
}
