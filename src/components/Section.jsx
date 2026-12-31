import Reveal from './Reveal'

// The highlighted part of a section heading.
export function Accent({ children }) {
  return <span className="bg-gradient-to-r from-rose-200 to-rose-500 bg-clip-text text-transparent">{children}</span>
}

export default function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} data-zone className="relative scroll-mt-16 py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mb-8 sm:mb-12">
          <p className="mb-4 inline-block rounded-md border border-red-400/30 bg-red-900/20 px-3 py-1 font-mono text-xs uppercase tracking-wider text-red-300">● {eyebrow}</p>
          <h2 className="text-2xl font-bold sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 text-sm text-neutral-400">{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
