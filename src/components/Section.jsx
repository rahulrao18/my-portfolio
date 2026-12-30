import Reveal from './Reveal'

// The highlighted part of a section heading.
export function Accent({ children }) {
  return <span className="bg-gradient-to-r from-rose-200 to-rose-500 bg-clip-text text-transparent">{children}</span>
}

export default function Section({ id, eyebrow, title, subtitle, centered = false, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl scroll-mt-16 px-5 py-14 sm:px-6 sm:py-24">
      <Reveal className={`mb-8 sm:mb-12 ${centered ? 'text-center' : ''}`}>
        <p className="mb-4 inline-block rounded-md border border-red-400/30 bg-red-900/20 px-3 py-1 font-mono text-xs uppercase tracking-wider text-red-300">● {eyebrow}</p>
        <h2 className="text-2xl font-bold sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-sm text-neutral-400">{subtitle}</p>}
      </Reveal>
      {children}
    </section>
  )
}
