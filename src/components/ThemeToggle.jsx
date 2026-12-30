import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'

const STEP = 350 // time between one part of the page changing and the next
const EFFECTS = 2400 // long enough for the last effect to finish

const zones = () => [...document.querySelectorAll('[data-zone]')]
const setMode = (el, theme) => el.setAttribute('data-mode', theme)
// Phones and tablets get a much cheaper switch, because the full one can freeze slower devices.
const isLite = () => window.matchMedia('(pointer: coarse), (width < 40rem)').matches

// The moon / sun button. It changes the page one visible part at a time, from the top down.
export default function ThemeToggle() {
  // index.html has already put the saved theme on <html>, so the first paint is correct.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const [sweep, setSweep] = useState(null)
  const timers = useRef([])

  useLayoutEffect(() => {
    zones().forEach((el) => setMode(el, document.documentElement.dataset.theme || 'light'))
    // Colour transitions are switched on only after the first paint, so loading the page does not animate.
    const frame = requestAnimationFrame(() => document.documentElement.setAttribute('data-ready', ''))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Changes everything in one go. Where the browser supports it, the new colours then open out
  // in a circle from the button. That animates a picture of the page, so it stays smooth.
  const switchLite = (next, still, button) => {
    const root = document.documentElement
    const apply = () => {
      flushSync(() => {
        setTheme(next)
        setSweep(null)
      })
      root.dataset.theme = next
      zones().forEach((el) => {
        el.removeAttribute('data-turn')
        setMode(el, next)
      })
    }
    const done = () => root.removeAttribute('data-lite')

    root.setAttribute('data-lite', '') // turns the colour transitions off
    if (still || !document.startViewTransition) {
      apply()
      requestAnimationFrame(() => requestAnimationFrame(done))
      return
    }
    const box = button.getBoundingClientRect()
    root.style.setProperty('--switch-x', `${box.left + box.width / 2}px`)
    root.style.setProperty('--switch-y', `${box.top + box.height / 2}px`)
    document.startViewTransition(apply).finished.finally(done)
  }

  const toggle = (event) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timers.current.forEach(clearTimeout)
    timers.current = []
    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

    // A switch during the opening animation ends the opening.
    document.documentElement.removeAttribute('data-intro')
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }

    if (isLite()) return switchLite(next, still, event.currentTarget)

    setTheme(next)
    document.documentElement.dataset.theme = next

    let turn = 0
    zones().forEach((el) => {
      el.removeAttribute('data-turn')
      const box = el.getBoundingClientRect()
      // Parts that are off screen change at once, with no effects.
      if (still || box.bottom <= 0 || box.top >= window.innerHeight) return setMode(el, next)
      later(() => {
        // Cards in this part flip one after another.
        el.querySelectorAll('.panel').forEach((card, i) => card.style.setProperty('--turn-delay', `${Math.min(i, 8) * 90}ms`))
        el.setAttribute('data-turn', next)
        setMode(el, next)
        later(() => el.removeAttribute('data-turn'), EFFECTS)
      }, turn++ * STEP)
    })

    if (still) return
    setSweep(next)
    later(() => setSweep(null), EFFECTS)
  }

  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <>
      <button type="button" onClick={toggle} aria-label={label} title={label} className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:border-red-400/60">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          {theme === 'dark' ? (
            <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
          ) : (
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          )}
        </svg>
      </button>
      {/* Drawn on <body>, because the navbar is animated and would trap a fixed line inside it. */}
      {sweep && createPortal(<div key={sweep} aria-hidden="true" className={`sweep sweep-${sweep}`} />, document.body)}
    </>
  )
}
