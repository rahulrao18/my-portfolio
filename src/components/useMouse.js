import { useEffect } from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'

// Smoothed mouse position in viewport pixels. Stays off-screen until a mouse moves,
// and does nothing on touch devices or when the user prefers reduced motion.
export default function useMouse(spring = { stiffness: 120, damping: 22 }) {
  const reduced = useReducedMotion()
  const rawX = useMotionValue(-1000)
  const rawY = useMotionValue(-1000)
  const x = useSpring(rawX, spring)
  const y = useSpring(rawY, spring)

  useEffect(() => {
    if (reduced) return
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, rawX, rawY])

  return { x, y }
}
