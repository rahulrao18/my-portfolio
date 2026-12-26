import { motion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import { projects } from '../data'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built on the side">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <motion.article whileHover={{ y: -8 }} className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-colors hover:border-indigo-400/50">
              <div className={`flex h-36 items-center justify-center bg-gradient-to-br ${p.gradient} text-6xl transition-transform duration-500 group-hover:scale-110`}>
                <span className="transition-transform duration-500 group-hover:rotate-12">{p.icon}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-slate-400">{p.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs text-indigo-300">
                  {p.tags.map((t) => <li key={t} className="rounded-full bg-indigo-500/10 px-3 py-1">{t}</li>)}
                </ul>
                <div className="mt-5 flex gap-3 text-sm">
                  <a href={p.live} target="_blank" rel="noreferrer" className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-1.5 font-medium">Live demo ↗</a>
                  {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="glass rounded-full px-4 py-1.5 hover:border-indigo-400/60">Code ↗</a>}
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
