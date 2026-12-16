import { useEffect, useState } from 'react'

const FONTS = [
  '400 1em "Parisienne"',
  '400 1em "Cormorant Garamond"',
  '600 1em "Cormorant Garamond"',
  '700 1em "Cormorant Garamond"',
  '400 1em Inter',
  '500 1em Inter',
  '600 1em Inter',
  '700 1em Inter',
]
const TIMEOUT_MS = 8000 // give up waiting so a blocked font host never traps the visitor

export default function useFontsLoaded() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    let done = false
    const finish = () => { if (!done) { done = true; setLoaded(true) } }
    const timer = setTimeout(finish, TIMEOUT_MS)
    Promise.all(FONTS.map((f) => document.fonts.load(f)))
      .then(() => document.fonts.ready)
      .then(finish, finish)
    return () => clearTimeout(timer)
  }, [])
  return loaded
}
