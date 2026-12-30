import { motion } from 'motion/react'
import Section, { Accent } from './Section'
import Reveal from './Reveal'
import PhoneToggle from './PhoneToggle'
import { skills } from '../data'

const icons = { Languages: '⌨️', 'Backend & APIs': '⚙️', 'Databases & ORM': '🗄️', Frontend: '🎨', 'Core Practices': '🧩', 'Cloud & Tools': '☁️' }

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title={<>Technical <Accent>toolkit</Accent></>} subtitle="The languages, frameworks and practices I work with.">
      <PhoneToggle label={`View all ${skills.length} skill groups`}>
      <div className="rail grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 0.08}>
            <motion.div whileHover={{ y: -8 }} className="panel group h-full p-5 transition-colors hover:border-red-400/50 hover:bg-red-500/10">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-red-400/30 bg-red-900/20 text-lg transition-shadow group-hover:shadow-[0_0_16px_rgba(244,63,94,.6)]">{icons[g.group]}</span>
                <h3 className="font-semibold">{g.group}</h3>
              </div>
              <ul className="flex flex-wrap gap-1.5 text-xs text-neutral-300">
                {g.items.map((s) => <li key={s} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 hover:border-red-400/50 hover:bg-red-500/20">{s}</li>)}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
      </PhoneToggle>
    </Section>
  )
}
