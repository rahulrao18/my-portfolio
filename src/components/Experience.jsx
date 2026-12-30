import Section from './Section'
import Reveal from './Reveal'
import PhoneToggle from './PhoneToggle'
import { experience } from '../data'

// The body of a role card.
function Details({ role, withSummary = false }) {
  return (
    <>
      {withSummary && <p className="mt-3 text-sm leading-relaxed text-neutral-300">{role.summary}</p>}
      <h4 className="mb-3 mt-5 text-sm font-semibold">Key Highlights</h4>
      <div className={`grid gap-3 ${role.highlights.length > 1 ? 'lg:grid-cols-3' : ''}`}>
        {role.highlights.map((h) => (
          <div key={h.title} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <h5 className="text-sm font-semibold">{h.title}</h5>
            <p className="mt-2 text-xs leading-relaxed text-neutral-400">{h.text}</p>
          </div>
        ))}
      </div>
      <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
        {role.tech.map((t) => <li key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">{t}</li>)}
      </ul>
    </>
  )
}

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={<>Where I&apos;ve <span className="bg-gradient-to-r from-rose-200 to-rose-500 bg-clip-text text-transparent">Built &amp; Shipped</span></>}
      subtitle="Full-stack and backend engineering on B2B/CRM products."
    >
      <ol>
        {experience.roles.map((r, i) => {
          const current = i === 0
          return (
            <li key={r.title} className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 md:grid-cols-[170px_24px_minmax(0,1fr)]">
              <div className="col-start-2 mb-3 font-semibold uppercase tracking-wide md:col-start-1 md:row-start-1 md:mb-0 md:pt-6 md:text-right">
                {experience.company}
              </div>
              {/* The line and dot of the timeline. */}
              <div aria-hidden="true" className="relative col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2 md:row-span-1">
                <span className={`absolute inset-y-0 w-px ${current ? 'bg-red-500/60' : 'bg-white/15'}`} />
                <span className={`relative mt-7 h-3 w-3 rounded-full ${current ? 'bg-rose-500 shadow-[0_0_12px_3px_rgba(244,63,94,.6)]' : 'bg-neutral-500'}`} />
              </div>
              <Reveal delay={i * 0.1} className="col-start-2 min-w-0 pb-6 md:col-start-3 md:row-start-1">
                <article className={`panel p-6 transition-colors hover:border-red-400/40 ${current ? 'border-red-400/25 bg-red-950/25' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1 basis-72">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-semibold">{r.title}</h3>
                        <span className="chip">{r.period}</span>
                      </div>
                      {current && <p className="mt-3 text-sm leading-relaxed text-neutral-300">{r.summary}</p>}
                    </div>
                    {r.facts && (
                      <ul className="space-y-1 rounded-xl border border-red-400/25 bg-red-900/15 px-4 py-3 font-mono text-xs text-red-100">
                        {r.facts.map((f) => <li key={f}>▪ {f}</li>)}
                      </ul>
                    )}
                  </div>
                  {current ? <Details role={r} /> : <div className="mt-4 sm:mt-0"><PhoneToggle label="Show details"><Details role={r} withSummary /></PhoneToggle></div>}
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
