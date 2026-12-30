import { motion } from 'motion/react'
import Section, { Accent } from './Section'
import Reveal from './Reveal'
import { education } from '../data'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title={<>Academic <Accent>background</Accent></>}>
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <motion.div whileHover={{ y: -8 }} className="panel group flex h-full flex-col p-5 transition-colors hover:border-red-400/50 hover:bg-red-500/10">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-400/30 bg-red-900/20 text-lg transition-shadow group-hover:shadow-[0_0_16px_rgba(244,63,94,.6)]">🎓</span>
                <span className="chip">{e.year}</span>
              </div>
              <h3 className="text-lg font-semibold">{e.degree}</h3>
              <p className="mt-2 flex-1 text-sm text-neutral-400">{e.school}</p>
              <p className="mt-4 w-fit rounded-md bg-white/5 px-2 py-1 text-[0.7rem] text-neutral-300">{e.place}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
