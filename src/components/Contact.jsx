import { motion } from 'motion/react'
import Section from './Section'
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
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <Reveal><p className="-mt-6 mb-10 max-w-xl text-slate-400">I&apos;m open to full-time roles, relocation and remote work. Reach out — I&apos;d love to hear from you.</p></Reveal>
      <div className="grid gap-5 sm:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.08}>
            <motion.a whileHover={{ y: -6 }} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20 text-2xl">{c.icon}</span>
              <span className="min-w-0"><span className="block text-sm text-slate-500">{c.label}</span><span className="block truncate font-medium">{c.value}</span></span>
            </motion.a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
