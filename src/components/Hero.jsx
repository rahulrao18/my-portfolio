import { useState } from 'react'
import { motion, useTransform } from 'motion/react'
import Circuit from './Circuit'
import useMouse from './useMouse'
import LoadingImage from './LoadingImage'
import { Aura, Halo, Sky, Sparkles } from './LightDecor'
import { profile } from '../data'
import photo from '../assets/profile.webp'

// Outline icons drawn with the current text colour. Each path is on a 24x24 grid.
// Each delay times the label's glow to the moment the circuit pulse passes through it.
const highlights = [
  { label: 'Full Stack Web Developer', delay: '-2.32s', icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5' },
  { label: '9+ CRM Modules Shipped', delay: '-2.65s', icon: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9' },
  { label: 'System Designer', delay: '-2.99s', icon: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4' },
  { label: 'Master of Computer Application', delay: '-0.32s', icon: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6' },
]

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

// A blurred background blob that drifts with the cursor; higher depth moves further.
function Blob({ mouse, depth, position, look }) {
  const x = useTransform(mouse.x, (v) => (v < 0 ? 0 : (v - window.innerWidth / 2) * depth))
  const y = useTransform(mouse.y, (v) => (v < 0 ? 0 : (v - window.innerHeight / 2) * depth))
  return (
    <motion.div style={{ x, y }} className={`absolute ${position}`}>
      <div className={`h-full w-full animate-blob rounded-full blur-3xl ${look}`} />
    </motion.div>
  )
}

function CopyEmail() {
  const [status, setStatus] = useState('Copy Email')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // The clipboard can be blocked, so show the address to copy by hand.
      setStatus(profile.email)
      return
    }
    setStatus('Copied ✓')
    setTimeout(() => setStatus('Copy Email'), 2000)
  }
  return (
    <button type="button" onClick={copy} className="cursor-pointer px-3 py-3 text-sm font-medium text-neutral-400 hover:text-white">
      ⧉ {status}
    </button>
  )
}

export default function Hero() {
  const mouse = useMouse({ stiffness: 50, damping: 20 })
  return (
    <section id="home" data-zone className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-24 sm:px-6 sm:py-24">
      <Sky />
      <div className="dark-fx pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(185,28,28,.45),transparent_65%),linear-gradient(135deg,rgba(127,29,29,.55),transparent_70%)]" />
        <Blob mouse={mouse} depth={0.12} position="left-[10%] top-[15%] h-80 w-80" look="bg-red-700/30" />
        <Blob mouse={mouse} depth={-0.09} position="right-[10%] top-[30%] h-96 w-96" look="bg-rose-800/30 [animation-delay:-5s]" />
        <Blob mouse={mouse} depth={0.06} position="bottom-[5%] left-[35%] h-72 w-72" look="bg-red-500/15 [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:gap-16 lg:grid-cols-[1.35fr_1fr]">
        <motion.div variants={{ show: { transition: { staggerChildren: 0.12 } } }} initial="hidden" animate="show" className="min-w-0">
          <motion.span variants={item} className="inline-block rounded-full border border-red-400/30 bg-red-900/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-red-300">
            Full Stack &amp; Backend Engineer
          </motion.span>
          <motion.h1 variants={item} className="mt-6 text-[2.25rem] font-extrabold leading-tight tracking-tight sm:text-6xl">
            Hi, I&apos;m <span className="hero-name bg-gradient-to-r from-red-100 via-rose-300 to-rose-500 bg-clip-text text-transparent">{profile.name}</span>
          </motion.h1>
          <motion.h2 variants={item} className="mt-2 max-w-lg text-xl font-bold leading-snug tracking-tight sm:text-4xl">
            Building scalable B2B &amp; CRM web applications
          </motion.h2>
          <motion.p variants={item} className="mt-5 max-w-lg font-sans text-base leading-relaxed text-neutral-400 sm:text-lg">
            From normalized database design and robust NestJS REST APIs to polished React interfaces.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href="#projects" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 shadow-lg shadow-black/30">
              View my projects ↗
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href={profile.cv} download className="glass rounded-full px-6 py-3 text-sm font-semibold">
              Download CV ↓
            </motion.a>
            <CopyEmail />
          </motion.div>
          <motion.p variants={item} className="mt-7 font-sans text-xs text-neutral-500">
            📍 {profile.location} • Open to opportunities
          </motion.p>
        </motion.div>

        <motion.div variants={item} initial="hidden" animate="show" className="relative mx-auto w-full max-w-60 sm:max-w-80">
          <Circuit />
          <Aura />
          <div data-photo className="panel relative bg-[#1c1112] p-2 shadow-2xl shadow-red-950/60">
            <div className="aspect-[4/5] overflow-hidden rounded-xl">
              <LoadingImage src={photo} alt={profile.name} fetchPriority="high" />
            </div>
          </div>
          <Halo />
          <Sparkles />
          <ul className="intro-labels absolute z-20 -left-4 bottom-2 space-y-1 text-[0.6rem] sm:bottom-6 sm:space-y-2 sm:text-xs font-medium sm:-left-16">
            {highlights.map((h) => (
              <li key={h.label} style={{ animationDelay: h.delay }} className="animate-spark flex w-fit items-center gap-1 rounded-md sm:gap-2 sm:rounded-lg border border-white/15 bg-black/65 px-1.5 py-0.5 text-white sm:px-3 sm:py-2 shadow-lg backdrop-blur-md">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-2.5 w-2.5 shrink-0 sm:h-4 sm:w-4">
                  <path d={h.icon} />
                </svg>
                {h.label}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
