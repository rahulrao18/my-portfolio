import { useEffect, useRef } from 'react'
import { animate, useInView } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import { profile, stats } from '../data'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix } })
    return () => c.stop()
  }, [inView, value, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Building systems that scale">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="space-y-4 text-lg leading-relaxed text-slate-300 md:col-span-3">
          {profile.summary.map((p, i) => <Reveal key={i} delay={i * 0.1}><p>{p}</p></Reveal>)}
        </div>
        <div className="grid gap-4 md:col-span-2">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 * i}>
              <div className="glass rounded-2xl p-5 transition hover:border-indigo-400/50">
                <div className="gradient-text text-4xl font-extrabold"><Counter value={s.value} suffix={s.suffix} /></div>
                <div className="mt-1 text-slate-400">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
