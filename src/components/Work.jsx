import { motion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import { modules } from '../data'

export default function Work() {
  return (
    <Section id="work" eyebrow="What I've built" title="CRM platform modules">
      <Reveal><p className="-mt-6 mb-10 max-w-2xl text-slate-400">End-to-end features I designed and delivered across the B2B CRM web application at AUM Tech Labs.</p></Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {modules.map((m, i) => (
          <Reveal key={m.name} delay={(i % 4) * 0.08}>
            <motion.div whileHover={{ y: -8 }} className="glass group h-full rounded-2xl p-6 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-purple-500/30 text-2xl transition-transform group-hover:scale-110 group-hover:rotate-6">{m.icon}</div>
              <h3 className="font-semibold">{m.name}</h3>
              <p className="mt-2 text-sm text-slate-400">{m.desc}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
