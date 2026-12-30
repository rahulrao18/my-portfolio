import { motion } from 'motion/react'
import Section, { Accent } from './Section'
import Reveal from './Reveal'
import { profile } from '../data'

const cards = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: '✉️' },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: '📞' },
  { label: 'LinkedIn', value: 'rahul-rao', href: profile.linkedin, icon: '💼' },
  { label: 'GitHub', value: 'rahulrao18', href: profile.github, icon: '🐙' },
]

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title={<>Let&apos;s <Accent>work together</Accent></>}>
      <Reveal><p className="-mt-6 mb-10 max-w-xl text-neutral-400">I&apos;m open to full-time roles, relocation and remote work. Reach out — I&apos;d love to hear from you.</p></Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.08}>
            <motion.a whileHover={{ y: -6 }} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="panel group flex items-center gap-4 p-5 transition-colors hover:border-red-400/50 hover:bg-red-500/10">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg transition-shadow group-hover:shadow-[0_0_16px_rgba(244,63,94,.6)] border border-red-400/30 bg-red-900/20 text-2xl">{c.icon}</span>
              <span className="min-w-0 flex-1"><span className="block font-mono text-xs uppercase tracking-wider text-neutral-500">{c.label}</span><span className="block truncate font-medium">{c.value}</span></span>
              <span aria-hidden="true" className="text-neutral-500 group-hover:text-red-300">↗</span>
            </motion.a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
