import Reveal from './Reveal'

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl scroll-mt-16 px-6 py-24">
      <Reveal className="mb-12">
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-indigo-400">{eyebrow}</p>
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}
