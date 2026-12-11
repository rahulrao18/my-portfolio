import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { profile } from '../data'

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

export default function Hero() {
  const typed = useTypewriter(profile.roles)
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-[15%] h-80 w-80 animate-blob rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="absolute right-[10%] top-[30%] h-96 w-96 animate-blob rounded-full bg-purple-600/25 blur-3xl [animation-delay:-5s]" />
        <div className="absolute bottom-[5%] left-[35%] h-72 w-72 animate-blob rounded-full bg-cyan-500/20 blur-3xl [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <motion.div variants={{ show: { transition: { staggerChildren: 0.15 } } }} initial="hidden" animate="show" className="relative z-10 max-w-3xl text-center">
        <motion.span variants={item} className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-slate-300">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
          Open to opportunities
        </motion.span>
        <motion.p variants={item} className="mb-2 text-lg text-slate-400">Hi, I&apos;m</motion.p>
        <motion.h1 variants={item} className="text-5xl font-extrabold tracking-tight sm:text-7xl">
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
