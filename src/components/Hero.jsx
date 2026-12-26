import { useEffect, useState } from 'react'
import { motion, useTransform } from 'motion/react'
import useMouse from './useMouse'
import { profile } from '../data'
import photo from '../assets/profile.jpg'

function useTypewriter(words) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i]
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1))
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1400)
        } else {
          setText(word.slice(0, text.length - 1))
          if (text.length - 1 === 0) { setDel(false); setI((i + 1) % words.length) }
        }
      },
      del ? 35 : 75,
    )
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return text
}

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

export default function Hero() {
  const mouse = useMouse({ stiffness: 50, damping: 20 })
  const typed = useTypewriter(profile.roles)
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
      <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
        <Blob mouse={mouse} depth={0.12} position="left-[10%] top-[15%] h-80 w-80" look="bg-indigo-600/30" />
        <Blob mouse={mouse} depth={-0.09} position="right-[10%] top-[30%] h-96 w-96" look="bg-purple-600/25 [animation-delay:-5s]" />
        <Blob mouse={mouse} depth={0.06} position="bottom-[5%] left-[35%] h-72 w-72" look="bg-cyan-500/20 [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <motion.div variants={{ show: { transition: { staggerChildren: 0.15 } } }} initial="hidden" animate="show" className="relative z-10 max-w-3xl text-center">
        <motion.div variants={item} className="mx-auto mb-5 h-36 w-36 rounded-full p-1 shadow-xl shadow-indigo-500/30 sm:h-44 sm:w-44 relative">
          {/* Only this layer spins, so the colours move around the ring while the photo stays still. */}
          <div className="absolute inset-0 animate-[spin_4s_linear_infinite] rounded-full bg-[conic-gradient(#818cf8,#c084fc,#f472b6,#fbbf24,#34d399,#22d3ee,#818cf8)]" />
          <div className="relative h-full w-full overflow-hidden rounded-full">
            {/* Zoomed toward the face so it stays readable at avatar size. */}
            <img src={photo} alt={profile.name} className="h-full w-full origin-[50%_30%] scale-[1.35] object-cover" />
          </div>
        </motion.div>
        <br />
        <motion.span variants={item} className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-slate-300">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
          Open to opportunities
        </motion.span>
        <motion.p variants={item} className="mb-2 text-lg text-slate-400">Hi, I&apos;m</motion.p>
        <motion.h1 variants={item} className="text-[2.5rem] font-extrabold tracking-tight sm:text-7xl">
          <span className="gradient-text">{profile.name}</span>
        </motion.h1>
        <motion.h2 variants={item} className="mt-4 h-9 text-xl font-medium text-slate-200 sm:text-2xl">
          {typed}<span className="animate-blink text-indigo-400">|</span>
        </motion.h2>
        <motion.p variants={item} className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">{profile.tagline}</motion.p>
        <motion.div variants={item} className="mt-9 flex flex-wrap justify-center gap-4">
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href="#work" className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-7 py-3 font-semibold shadow-lg shadow-indigo-500/30">
            View my work
          </motion.a>
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href={profile.cv} download className="glass rounded-full px-7 py-3 font-semibold hover:border-indigo-400/60">
            Download CV ↓
          </motion.a>
        </motion.div>
        <motion.p variants={item} className="mt-8 text-sm text-slate-500">📍 {profile.location}</motion.p>
      </motion.div>

      <a href="#about" aria-label="Scroll down" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float text-slate-500">↓</a>
    </section>
  )
}
