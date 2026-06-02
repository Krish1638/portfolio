import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import resumeData from '@/data/resume-data.json'

export default function Footer() {
  const { personal } = resumeData

  return (
    <footer className="relative border-t border-white/[0.04] py-12 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div>
            <p className="font-display font-bold text-lg gradient-text mb-1">{personal.name}</p>
            <p className="text-white/30 text-sm font-mono">{personal.title}</p>
          </div>

          {/* Center: nav */}
          <div className="flex items-center gap-6 text-sm text-white/30">
            {['about', 'skills', 'projects', 'ai-lab', 'achievements', 'contact'].map((id) => (
              <button
                key={id}
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                className="hover:text-white/70 transition-colors capitalize"
              >
                {id.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Right: social */}
          <div className="flex items-center gap-3">
            {[
              { icon: FiGithub, url: personal.github },
              { icon: FiLinkedin, url: personal.linkedin },
              { icon: FiMail, url: `mailto:${personal.email}` },
            ].map((s, i) => (
              <motion.a
                key={i}
                href={s.url}
                target={s.url.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                data-cursor-hover
                className="p-2.5 rounded-full border border-white/8 text-white/40 hover:text-white/80 hover:border-white/20 transition-all"
              >
                <s.icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/20 font-mono">
          <p>© 2026 {personal.name}. Built with React, Three.js, Framer Motion & GSAP.</p>
          <p className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            Open to work
          </p>
        </div>
      </div>
    </footer>
  )
}
