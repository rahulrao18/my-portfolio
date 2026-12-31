import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const LINK = 130 // max distance between two dots for a line
const REACH = 170 // cursor radius that pushes dots away
const SYMBOLS = ['</>', '{ }', '( )', '=>', '[ ]', ';']
// Light mode draws fewer and fainter points, so the symbols stay behind the text. Phones get the fewest.

// Full-screen network behind the whole site: dots in dark mode, code symbols in light mode.
// It shifts against the cursor (nearer points move further) and points close to the cursor are pushed aside.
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
      const light = document.documentElement.dataset.theme === 'light'
      shift.x += ((mouse.x === null ? 0 : w / 2 - mouse.x) - shift.x) * 0.05
      shift.y += ((mouse.y === null ? 0 : h / 2 - mouse.y) - shift.y) * 0.05
      ctx.clearRect(0, 0, w, h)
      const phone = w < 640
      ctx.globalAlpha = light ? (phone ? 0.4 : 0.6) : 1

      const points = (light ? dots.slice(0, phone ? 16 : 45) : dots).map((d) => {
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
        return { x, y, r: 0.8 + d.depth * 1.6, size: 11 + d.depth * 6 }
      })

      ctx.fillStyle = light ? 'rgba(2, 132, 199, 0.8)' : 'rgba(255, 237, 237, 0.75)'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const line = light ? '2, 132, 199' : '255, 228, 228'
      const strength = light ? 0.3 : 0.22
      points.forEach((a, i) => {
        if (light) {
          ctx.font = `700 ${a.size}px ui-monospace, Consolas, monospace`
          ctx.fillText(SYMBOLS[i % SYMBOLS.length], a.x, a.y)
        } else {
          ctx.beginPath()
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
          ctx.fill()
        }
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const squared = dx * dx + dy * dy
          if (squared < LINK * LINK) {
            const dist = Math.sqrt(squared)
            ctx.strokeStyle = `rgba(${line}, ${strength * (1 - dist / LINK)})`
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

    // With reduced motion nothing loops, so the still picture is redrawn when the theme changes.
    const themeWatch = new MutationObserver(() => reduced && draw())
    themeWatch.observe(document.documentElement, { attributeFilter: ['data-theme'] })

    resize()
    if (!reduced) frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      themeWatch.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  return <canvas ref={ref} aria-hidden="true" className="particles pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}
