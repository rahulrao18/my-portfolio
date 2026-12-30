import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { profile } from '../data'

// Every section is watched and listed in the mobile menu; the desktop bar shows the main ones.
const sections = ['about', 'experience', 'work', 'projects', 'skills', 'education', 'contact']
const mainLinks = ['about', 'experience', 'work', 'projects', 'skills', 'contact']

const socials = [
  { label: 'GitHub', href: profile.github, path: 'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.06.78 2.14v3.18c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5z' },
  { label: 'LinkedIn', href: profile.linkedin, path: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.54h.06c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.2c0-1.24-.02-2.84-1.8-2.84s-2.08 1.35-2.08 2.75V21h-4z' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((id) => {
      const section = document.getElementById(id)
      if (section) io.observe(section)
    })
    return () => io.disconnect()
  }, [])

  return (
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6 }} className="fixed inset-x-0 top-3 z-50 px-3">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-red-400/25 bg-[#160c0e]/75 shadow-[0_0_30px_rgba(220,38,38,.25)] backdrop-blur-md">
        <nav className="flex items-center justify-between gap-3 px-4 py-2.5">
          <a href="#home" className="flex items-center gap-3">
            <span className="text-2xl font-extrabold">RR<span className="text-rose-500">.</span></span>
            <span className="text-xs leading-tight">
              <span className="block font-semibold">{profile.name}</span>
              <span className="block text-neutral-500">— Full Stack</span>
            </span>
          </a>
          <ul className="hidden items-center gap-1 lg:flex">
            {mainLinks.map((l) => (
              <li key={l}>
                <a href={`#${l}`} aria-current={active === l ? 'true' : undefined} className={`relative block px-3 py-2 text-sm capitalize transition-colors ${active === l ? 'text-white' : 'text-neutral-400 hover:text-white'}`}>
                  {l}
                  {active === l && <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs text-emerald-300 xl:flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Available for hire
            </span>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:border-red-400/60 sm:flex">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d={s.path} /></svg>
              </a>
            ))}
            <a href="#contact" className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-200">Let&apos;s Talk ↗</a>
            <button type="button" className="px-1 text-2xl text-neutral-300 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
              {open ? '✕' : '☰'}
            </button>
          </div>
        </nav>
        {open && (
          <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex flex-col gap-4 px-5 pb-5 pt-2 lg:hidden">
            {sections.map((l) => (
              <li key={l}><a href={`#${l}`} onClick={() => setOpen(false)} className="capitalize text-neutral-300">{l}</a></li>
            ))}
          </motion.ul>
        )}
        <motion.div style={{ scaleX }} className="h-0.5 origin-left bg-gradient-to-r from-red-900 via-red-600 to-red-300" />
      </div>
    </motion.header>
  )
}
