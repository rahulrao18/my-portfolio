import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const LINK = 130 // max distance between two dots for a line
const REACH = 170 // cursor radius that pushes dots away

// Full-screen dots behind the whole site. The field shifts against the cursor
// (nearer dots move further) and dots close to the cursor are pushed aside.
export default function ParticleField() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let dots = []
    let frame = 0
    const mouse = { x: null, y: null }
    const shift = { x: 0, y: 0 }

    const draw = () => {
      // Light mode hides the dots, so nothing is calculated until dark mode is back.
      if (!reduced && document.documentElement.dataset.theme === 'light') {
        frame = requestAnimationFrame(draw)
        return
      }
      shift.x += ((mouse.x === null ? 0 : w / 2 - mouse.x) - shift.x) * 0.05
      shift.y += ((mouse.y === null ? 0 : h / 2 - mouse.y) - shift.y) * 0.05
      ctx.clearRect(0, 0, w, h)

      const points = dots.map((d) => {
        if (!reduced) {
          d.x = (d.x + d.vx + w) % w
          d.y = (d.y + d.vy + h) % h
        }
        let x = (((d.x + shift.x * d.depth * 0.2) % w) + w) % w
        let y = (((d.y + shift.y * d.depth * 0.2) % h) + h) % h
        if (mouse.x !== null) {
          const dx = x - mouse.x
          const dy = y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist > 0 && dist < REACH) {
            const push = ((REACH - dist) / REACH) * 60
            x += (dx / dist) * push
            y += (dy / dist) * push
          }
        }
        return { x, y, r: 0.8 + d.depth * 1.6 }
      })

      ctx.fillStyle = 'rgba(255, 237, 237, 0.75)'
      points.forEach((a, i) => {
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const squared = dx * dx + dy * dy
          if (squared < LINK * LINK) {
            const dist = Math.sqrt(squared)
            ctx.strokeStyle = `rgba(255, 228, 228, ${0.22 * (1 - dist / LINK)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      })

      if (!reduced) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      const ratio = window.devicePixelRatio || 1
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(140, Math.round((w * h) / 10000))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        depth: Math.random(),
      }))
      if (reduced) draw()
    }

    const onMove = (e) => {
      if (reduced || e.pointerType !== 'mouse') return
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onLeave = () => { mouse.x = null; mouse.y = null }

    resize()
    if (!reduced) frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  return <canvas ref={ref} aria-hidden="true" className="particles pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}
