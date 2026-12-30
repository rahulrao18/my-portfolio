import { motion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import PhoneToggle from './PhoneToggle'
import { modules } from '../data'

const tech = ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'React', 'AWS S3']

export default function Work() {
  return (
    <Section
      id="work"
      eyebrow="Work & Architecture"
      title={<>CRM Platform <span className="bg-gradient-to-r from-rose-200 to-rose-500 bg-clip-text text-transparent">Modules</span></>}
    >
      <Reveal>
        <p className="-mt-6 mb-5 max-w-2xl text-neutral-400">End-to-end features I designed and delivered across the B2B CRM web application at AUM Tech Labs.</p>
        <p className="chip mb-6 inline-block">9+ Modules Delivered • AWS S3 • PostgreSQL</p>
      </Reveal>
      <PhoneToggle label={`View all ${modules.length} modules`}>
      <div className="rail grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {modules.map((m, i) => (
          <Reveal key={m.name} delay={(i % 4) * 0.08}>
            <motion.div whileHover={{ y: -8 }} className="panel group flex h-full flex-col p-4 transition-colors hover:border-red-400/50 hover:bg-red-500/10">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-red-400/30 bg-red-900/20 text-lg transition-shadow group-hover:shadow-[0_0_16px_rgba(244,63,94,.6)]">{m.icon}</div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold">{m.name}</h3>
                <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-neutral-400 group-hover:border-red-400/40 group-hover:text-red-300">{m.tag}</span>
              </div>
              <p className="mt-2 flex-1 text-sm text-neutral-400">{m.desc}</p>
              <p className="mt-4 w-fit rounded-md bg-white/5 px-2 py-1 text-xs text-neutral-300">{m.points}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
      </PhoneToggle>
      <Reveal>
        <div className="panel mt-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <span className="font-mono text-xs text-neutral-500">→ Built with</span>
          <ul className="flex flex-wrap gap-2">
            {tech.map((t) => <li key={t} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-neutral-300">{t}</li>)}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
