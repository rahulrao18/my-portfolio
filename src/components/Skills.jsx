import { motion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import { skills } from '../data'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technical toolkit">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 0.08}>
            <div className="glass h-full rounded-2xl p-6 transition-colors hover:border-indigo-400/40">
              <h3 className="mb-4 font-semibold text-indigo-300">{g.group}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <motion.span key={s} whileHover={{ scale: 1.08, y: -2 }} className="cursor-default rounded-lg bg-white/5 px-3 py-1.5 text-sm text-slate-200 ring-1 ring-white/10 hover:bg-indigo-500/20 hover:ring-indigo-400/50">
                    {s}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
