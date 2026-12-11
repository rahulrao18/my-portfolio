import Section from './Section'
import Reveal from './Reveal'
import { education } from '../data'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <div className="glass h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-indigo-400/40">
              <span className="gradient-text text-3xl font-extrabold">{e.year}</span>
              <h3 className="mt-3 text-lg font-semibold">{e.degree}</h3>
              <p className="mt-1 text-slate-400">{e.school}</p>
              <p className="text-sm text-slate-500">{e.place}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
