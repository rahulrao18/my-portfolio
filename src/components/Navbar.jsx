import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'

const links = ['about', 'experience', 'work', 'projects', 'skills', 'education', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => document.getElementById(l) && io.observe(document.getElementById(l)))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? 'glass border-x-0 border-t-0 bg-[#0e0c0c]/80' : ''}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-extrabold">
          <span className="gradient-text">RR</span><span className="text-red-400">.</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l}`}
                className={`rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${active === l ? 'bg-red-500/20 text-white' : 'text-neutral-400 hover:text-white'}`}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button className="text-2xl text-neutral-300 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </nav>
      {open && (
        <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex flex-col gap-4 px-6 pb-5 md:hidden">
          {links.map((l) => (
            <li key={l}><a href={`#${l}`} onClick={() => setOpen(false)} className="capitalize text-neutral-300">{l}</a></li>
          ))}
        </motion.ul>
      )}
      <motion.div style={{ scaleX }} className="h-0.5 origin-left bg-gradient-to-r from-red-900 via-red-600 to-red-300" />
    </motion.header>
  )
}
