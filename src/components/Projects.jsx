import { motion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import LoadingImage from './LoadingImage'
import { projects } from '../data'

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title={<>Things I&apos;ve <span className="bg-gradient-to-r from-rose-200 to-rose-500 bg-clip-text text-transparent">built on the side</span></>}
      subtitle="Personal apps and utilities I built outside client work."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.1}>
            <motion.article whileHover={{ y: -8 }} className="panel group flex h-full flex-col overflow-hidden transition-colors hover:border-red-400/50 hover:bg-red-500/5">
              <a href={p.live} target="_blank" rel="noreferrer" className="block aspect-video overflow-hidden border-b border-white/10">
                <LoadingImage src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className="group-hover:scale-105" />
              </a>
              <div className="flex flex-1 flex-col p-4">
                <ul aria-label="Technologies" className="flex flex-wrap gap-1.5 text-[0.7rem] text-neutral-400">
                  {p.tags.map((t) => <li key={t} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5">{t}</li>)}
                </ul>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">{p.desc}</p>
                <ul aria-label="Features" className="mt-4 flex flex-wrap gap-1.5 text-[0.7rem] text-red-100">
                  {p.features.map((f) => <li key={f} className="rounded-md bg-red-900/25 px-2 py-1">▪ {f}</li>)}
                </ul>
                <div className="mt-4 flex gap-2 text-xs">
                  <a href={p.live} target="_blank" rel="noreferrer" className="rounded-lg bg-white px-3 py-2 font-semibold text-neutral-900 hover:bg-neutral-200">Live Demo ↗</a>
                  {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-semibold hover:border-red-400/60">Source Code ↗</a>}
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
