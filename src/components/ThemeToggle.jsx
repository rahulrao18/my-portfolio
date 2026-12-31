import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'

const zones = () => [...document.querySelectorAll('[data-zone]')]
const setMode = (el, theme) => el.setAttribute('data-mode', theme)
const HINT_DELAY = 2500 // lets the opening animation and the navbar settle first
const HINT_TIME = 10000 // how long the hint stays

// True for visitors who have never used the button.
const isNewVisitor = () => {
  try {
    return !localStorage.getItem('theme')
  } catch {
    return true
  }
}

// The moon / sun button.
export default function ThemeToggle() {
  // index.html has already put the saved theme on <html>, so the first paint is correct.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  // Where the "Try dark mode" bubble points, or null while it is hidden.
  const [hint, setHint] = useState(null)
  const button = useRef(null)
  const timers = useRef([])
  const hideHint = () => {
    timers.current.forEach(clearTimeout)
    setHint(null)
  }

  useEffect(() => {
    if (document.documentElement.dataset.theme === 'dark' || !isNewVisitor()) return
    const place = () => {
      const box = button.current.getBoundingClientRect()
      const fromRight = document.documentElement.clientWidth - (box.left + box.width / 2)
      const right = Math.max(12, fromRight - 40)
      return { top: box.bottom + 14, right, arrow: fromRight - right - 6 }
    }
    const move = () => setHint((current) => current && place())
    timers.current = [setTimeout(() => setHint(place()), HINT_DELAY), setTimeout(() => setHint(null), HINT_DELAY + HINT_TIME)]
    window.addEventListener('resize', move)
    return () => {
      timers.current.forEach(clearTimeout)
      window.removeEventListener('resize', move)
    }
  }, [])

  useLayoutEffect(() => {
    zones().forEach((el) => setMode(el, document.documentElement.dataset.theme || 'light'))
  }, [])

  // Changes everything in one go. Where the browser supports it, the old page then fades into the new one.
  const toggle = () => {
    hideHint()
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    const apply = () => {
      flushSync(() => setTheme(next))
      root.dataset.theme = next
      zones().forEach((el) => setMode(el, next))
    }
    const done = () => root.removeAttribute('data-switching')

    // A switch during the opening animation ends the opening.
    root.removeAttribute('data-intro')
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }

    root.setAttribute('data-switching', '') // turns other colour transitions off
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !document.startViewTransition) {
      apply()
      requestAnimationFrame(() => requestAnimationFrame(done))
      return
    }
    document.startViewTransition(apply).finished.finally(done)
  }

  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <>
      <button ref={button} type="button" onClick={toggle} aria-label={label} title={label} className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:border-red-400/60">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          {theme === 'dark' ? (
            <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
          ) : (
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          )}
        </svg>
        {hint && <span aria-hidden="true" className="theme-ping absolute inset-0 rounded-lg" />}
      </button>
      {/* Drawn on <body>, because the navbar hides anything that sticks out of it. */}
      {hint && createPortal(
        <div role="status" className="theme-hint fixed z-60 flex items-center gap-1 rounded-xl py-1.5 pl-3 pr-1.5 text-sm font-semibold" style={{ top: hint.top, right: hint.right }}>
          <span aria-hidden="true" className="theme-hint-arrow absolute -top-1.5 h-3 w-3 rotate-45" style={{ right: hint.arrow }} />
          <button type="button" onClick={toggle} className="cursor-pointer py-1">🌙 Try dark mode</button>
          <button type="button" onClick={hideHint} aria-label="Close hint" className="cursor-pointer px-2 py-1 opacity-70 hover:opacity-100">✕</button>
        </div>,
        document.body,
      )}
    </>
  )
}
