import { useEffect, useRef } from 'react'
import { animate, useInView } from 'motion/react'
import Section, { Accent } from './Section'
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

const icons = ['⏱️', '📦']

export default function About() {
  return (
    <Section id="about" eyebrow="About" title={<>Building systems <Accent>that scale</Accent></>}>
      <div className="grid gap-4 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="panel h-full space-y-4 p-6 leading-relaxed text-neutral-300">
            {profile.summary.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
        <div className="grid gap-4 md:col-span-2">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 * i}>
              <div className="panel group flex h-full items-center gap-4 p-5 transition-colors hover:border-red-400/50 hover:bg-red-500/10">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-red-400/30 bg-red-900/20 text-2xl transition-shadow group-hover:shadow-[0_0_16px_rgba(244,63,94,.6)]">{icons[i]}</span>
                <div>
                  <div className="gradient-text text-4xl font-extrabold"><Counter value={s.value} suffix={s.suffix} /></div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">{s.label}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
