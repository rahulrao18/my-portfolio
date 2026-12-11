import Section from './Section'
import Reveal from './Reveal'
import { experience } from '../data'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title={experience.company}>
      <div className="relative ml-3 border-l border-indigo-500/30 pl-8">
        {experience.roles.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.1} className="relative mb-12 last:mb-0">
            <span className="absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#070b17] ring-2 ring-indigo-400">
              <span className="h-2 w-2 rounded-full bg-indigo-400" />
            </span>
            <div className="glass rounded-2xl p-6 transition hover:border-indigo-400/40">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold">{r.title}</h3>
                <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-sm text-indigo-300">{r.period}</span>
              </div>
              <ul className="mt-4 space-y-3 text-slate-300">
                {r.points.map((p) => (
                  <li key={p} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" /><span>{p}</span></li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
