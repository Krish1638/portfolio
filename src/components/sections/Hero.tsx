import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import resumeData from '@/data/resume-data.json'
import MagneticButton from '@/components/ui/MagneticButton'

const ParticleField = lazy(() => import('@/components/three/ParticleField'))

const roles = [
  'Software Developer',
  'Problem Solver',
]

const floatingTech = [
  { label: 'React', color: '#61DAFB', angle: 0 },
  { label: 'Python', color: '#3776AB', angle: 60 },
  { label: 'LLaMA', color: '#8B5CF6', angle: 120 },
  { label: 'AWS', color: '#FF9900', angle: 180 },
  { label: 'Node.js', color: '#339933', angle: 240 },
  { label: 'RAG', color: '#06B6D4', angle: 300 },
]

interface HeroProps {
  onRecruiterMode: () => void
}

export default function Hero({ onRecruiterMode }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 3000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--mx', `${e.clientX}px`)
        spotlightRef.current.style.setProperty('--my', `${e.clientY}px`)
      }
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  const { personal } = resumeData

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-40" />

      {/* Dynamic spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99,102,241,0.06), transparent 70%)`,
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6366F1 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }} />

      {/* Three.js particle field */}
      <Suspense fallback={null}>
        <div className="absolute inset-0 pointer-events-none">
          <ParticleField />
        </div>
      </Suspense>

      {/* Floating tech stack */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {floatingTech.map((tech, i) => {
          const rad = (tech.angle * Math.PI) / 180
          const rx = 260, ry = 200
          const cx = 50 + Math.cos(rad) * 30
          const cy = 50 + Math.sin(rad) * 25
          return (
            <motion.div
              key={tech.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.7, scale: 1 }}
              transition={{ delay: 2.2 + i * 0.1, duration: 0.5 }}
              className="absolute"
              style={{ left: `${cx}%`, top: `${cy}%` }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                className="px-3 py-1 rounded-full text-xs font-mono border"
                style={{
                  borderColor: `${tech.color}30`,
                  background: `${tech.color}0A`,
                  color: tech.color,
                }}
              >
                {tech.label}
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="inline-flex items-center gap-1.5 mb-6 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-white/8 bg-white/3 backdrop-blur-sm max-w-[90vw]"
        >
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 pulse-dot flex-shrink-0" />
          <span className="text-[10px] sm:text-xs font-mono text-white/60 tracking-wide truncate">
            Available for opportunities
          </span>
        </motion.div>

        {/* Hero headline */}
        <div className="mb-6 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight leading-none"
          >
            <span className="block text-white">{personal.firstName}</span>
            <span className="block shimmer-text">Kumar Singh</span>
          </motion.h1>
        </div>

        {/* Role rotator */}
        <div className="h-10 mb-6 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 flex items-center justify-center text-lg sm:text-xl font-medium text-white/60"
            >
              <span className="text-indigo-400 mr-2">→</span>
              {roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.7 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-white/40 leading-relaxed mb-10"
        >
          {personal.tagline}
          <br />
          <span className="text-white/25 text-sm">
            Fine-tuning LLMs on AWS · Building React apps · Solving 450+ algorithmic problems
          </span>
        </motion.p>

        {/* Quick stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-10"
        >
          {resumeData.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.2 + i * 0.08 }}
              className="flex flex-col items-center"
            >
              <span className="text-2xl font-display font-bold gradient-text">
                {stat.value}{stat.suffix}
              </span>
              <span className="text-xs text-white/30 font-mono mt-0.5">{stat.description}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <MagneticButton
            variant="primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Work
          </MagneticButton>
          <MagneticButton
            variant="outline"
            onClick={onRecruiterMode}
          >
            ✦ Why Hire Me?
          </MagneticButton>
          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="p-2.5 rounded-full border border-white/8 text-white/50 hover:text-white hover:border-white/20 transition-all"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="p-2.5 rounded-full border border-white/8 text-white/50 hover:text-white hover:border-white/20 transition-all"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              data-cursor-hover
              className="p-2.5 rounded-full border border-white/8 text-white/50 hover:text-white hover:border-white/20 transition-all"
            >
              <FiMail size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown className="text-white/30" size={18} />
        </motion.div>
        <span className="text-[10px] font-mono tracking-[0.2em] text-white/20 uppercase">Scroll</span>
      </motion.div>
    </section>
  )
}
