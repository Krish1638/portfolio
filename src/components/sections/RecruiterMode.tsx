import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiDownload, FiArrowRight } from 'react-icons/fi'
import resumeData from '@/data/resume-data.json'

interface RecruiterModeProps {
  isOpen: boolean
  onClose: () => void
}

export default function RecruiterMode({ isOpen, onClose }: RecruiterModeProps) {
  const { recruiterSummary, personal } = resumeData

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col"
            style={{ background: 'var(--bg-secondary)', borderLeft: '1px solid rgba(99,102,241,0.2)' }}
          >
            {/* Header */}
            <div className="relative flex items-start justify-between p-6 border-b border-white/5 flex-shrink-0">
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6, #06B6D4)' }}
              />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">✦</span>
                  <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Recruiter Brief</span>
                </div>
                <h2 className="text-2xl font-display font-bold text-white">{recruiterSummary.headline}</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/20 transition-all flex-shrink-0"
                data-cursor-hover
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6" data-lenis-prevent>
              {/* Top line */}
              <div
                className="p-4 rounded-xl border border-indigo-500/20"
                style={{ background: 'rgba(99,102,241,0.05)' }}
              >
                <p className="text-white/70 text-sm leading-relaxed">{recruiterSummary.topLine}</p>
              </div>

              {/* Strengths */}
              <div>
                <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4">Why You Should Hire Him</h3>
                <div className="space-y-3">
                  {recruiterSummary.strengths.map((s, i) => (
                    <motion.div
                      key={s.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                      className="flex gap-4 p-4 rounded-xl border border-white/[0.04] hover:border-white/[0.08] transition-colors"
                      style={{ background: 'rgba(255,255,255,0.02)' }}
                    >
                      <div className="text-2xl flex-shrink-0">{s.icon}</div>
                      <div>
                        <h4 className="text-white/80 font-semibold text-sm mb-1">{s.title}</h4>
                        <p className="text-white/40 text-sm leading-relaxed">{s.detail}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Quick stats snapshot */}
              <div>
                <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4">At a Glance</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Stack', value: 'Full-Stack + AI/ML' },
                    { label: 'CGPA', value: '8.82 / 10' },
                    { label: 'Cost Impact', value: '60% reduction' },
                    { label: 'Algorithms', value: '450+ solved' },
                    { label: 'Cloud', value: 'AWS SageMaker' },
                    { label: 'Languages', value: 'EN · HI · TE' },
                  ].map((item) => (
                    <div key={item.label} className="p-3 rounded-lg border border-white/5 bg-white/[0.01]">
                      <p className="text-white/30 text-[10px] font-mono uppercase tracking-wider">{item.label}</p>
                      <p className="text-white/70 text-sm font-semibold mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Closing line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="p-4 rounded-xl text-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08))',
                  border: '1px solid rgba(99,102,241,0.2)',
                }}
              >
                <p className="text-white/60 text-sm font-medium italic">"{recruiterSummary.closingLine}"</p>
              </motion.div>
            </div>

            {/* Footer actions */}
            <div className="p-6 border-t border-white/5 flex-shrink-0 space-y-3">
              <a
                href={personal.resumeUrl}
                download
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 hover:shadow-lg hover:shadow-indigo-500/20 transition-all"
                data-cursor-hover
              >
                <FiDownload size={16} />
                Download Resume
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all"
                data-cursor-hover
              >
                Get in Touch <FiArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
