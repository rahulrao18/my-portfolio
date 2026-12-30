import { useEffect } from 'react'
import ParticleField from './components/ParticleField'
import useCenterCard from './components/useCenterCard'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Work from './components/Work'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import { profile } from './data'

const year = new Date().getFullYear()

export default function App() {
  useCenterCard()
  // The opening animation plays once. Removing the flag stops it replaying later.
  useEffect(() => {
    const timer = setTimeout(() => document.documentElement.removeAttribute('data-intro'), 3000)
    return () => clearTimeout(timer)
  }, [])
  return (
    <div className="font-sans antialiased">
      <ParticleField />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer data-zone className="border-t border-white/10 py-8 text-center text-sm text-neutral-500">
        © {year} {profile.name}
      </footer>
    </div>
  )
}
