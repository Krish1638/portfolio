import { useState, Suspense } from 'react'
import { AnimatePresence } from 'framer-motion'
import Cursor from '@/components/ui/Cursor'
import Loader from '@/components/ui/Loader'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import AILab from '@/components/sections/AILab'
import Achievements from '@/components/sections/Achievements'
import Contact from '@/components/sections/Contact'
import RecruiterMode from '@/components/sections/RecruiterMode'
import { useLenis } from '@/hooks/useLenis'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [recruiterOpen, setRecruiterOpen] = useState(false)

  useLenis()

  return (
    <>
      <Cursor />

      <AnimatePresence>
        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          <Navbar onRecruiterMode={() => setRecruiterOpen(true)} />

          <main>
            <Hero onRecruiterMode={() => setRecruiterOpen(true)} />
            <About />
            <Skills />
            <Projects />
            <AILab />
            <Achievements />
            <Contact />
          </main>

          <Footer />

          <RecruiterMode
            isOpen={recruiterOpen}
            onClose={() => setRecruiterOpen(false)}
          />
        </>
      )}
    </>
  )
}
