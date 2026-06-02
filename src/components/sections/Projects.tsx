import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FiGithub, FiExternalLink, FiChevronRight, FiX } from 'react-icons/fi'
import resumeData from '@/data/resume-data.json'
import SectionLabel from '@/components/ui/SectionLabel'
import { type Project } from '@/types'

function ProjectCard({ project, onExpand }: { project: Project; onExpand: (p: Project) => void }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer border border-white/[0.06] hover:border-indigo-500/30 transition-colors duration-500"
      data-cursor-hover
    >
      {/* Gradient header */}
      <div className="relative h-48 overflow-hidden" style={{ background: project.gradient }}>
        {/* Grid pattern */}
        <div className="absolute inset-0 grid-overlay opacity-30" />
        {/* Animated orb */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-white/10 blur-2xl"
        />
        {/* Type badge */}
        <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-black/30 text-white/80 backdrop-blur-sm border border-white/10">
          {project.type}
        </div>
        {/* Duration */}
        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-mono bg-black/20 text-white/60 backdrop-blur-sm">
          {project.duration}
        </div>
        {/* Metrics preview */}
        <div className="absolute bottom-4 left-4 right-4 flex gap-3">
          {project.metrics.slice(0, 2).map((m) => (
            <div key={m.label} className="px-2.5 py-1 rounded-lg bg-black/30 backdrop-blur-sm border border-white/10">
              <div className="text-white font-bold text-sm">{m.value}</div>
              <div className="text-white/50 text-[10px]">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6" style={{ background: 'var(--bg-card)' }}>
        <h3 className="font-display font-bold text-xl text-white mb-1 group-hover:text-indigo-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-indigo-400/70 text-xs font-mono mb-3">{project.subtitle}</p>
        <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.slice(0, 5).map((tech) => (
            <span key={tech} className="tech-chip">{tech}</span>
          ))}
          {project.techStack.length > 5 && (
            <span className="tech-chip">+{project.techStack.length - 5}</span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <button
            onClick={() => onExpand(project)}
            className="flex items-center gap-1.5 text-indigo-400 text-sm font-medium hover:text-indigo-300 transition-colors"
          >
            Case Study <FiChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <div className="flex gap-2">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" data-cursor-hover
                className="p-1.5 text-white/40 hover:text-white transition-colors">
                <FiGithub size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" data-cursor-hover
                className="p-1.5 text-white/40 hover:text-white transition-colors">
                <FiExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  // Lock body scroll and prevent Lenis from intercepting wheel events in the modal
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10"
        style={{ background: 'var(--bg-secondary)' }}
      >
        {/* Header gradient */}
        <div className="relative h-40 overflow-hidden flex-shrink-0" style={{ background: project.gradient }}>
          <div className="absolute inset-0 grid-overlay opacity-30" />
          <div className="absolute inset-0 flex items-end p-6">
            <div>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-black/30 text-white/80 border border-white/10 mb-2 inline-block">
                {project.type}
              </span>
              <h2 className="text-2xl font-display font-bold text-white">{project.title}</h2>
              <p className="text-white/60 text-sm font-mono">{project.duration}</p>
            </div>
          </div>
          <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white/70 hover:text-white transition-all">
            <FiX size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Description */}
          <p className="text-white/60 leading-relaxed">{project.longDescription}</p>

          {/* Metrics */}
          <div>
            <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Impact</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="p-3 rounded-xl border border-white/[0.06] bg-white/[0.02] text-center">
                  <div className="text-2xl font-display font-bold gradient-text">{m.value}</div>
                  <div className="text-white/60 text-xs font-semibold mt-1">{m.label}</div>
                  <div className="text-white/30 text-[10px]">{m.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Challenges</h3>
              <ul className="space-y-2">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex gap-2 text-sm text-white/50">
                    <span className="text-red-400/60 flex-shrink-0 mt-0.5">✗</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Solutions</h3>
              <ul className="space-y-2">
                {project.solutions.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm text-white/60">
                    <span className="text-emerald-400/70 flex-shrink-0 mt-0.5">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-chip">{tech}</span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-3 pt-2 border-t border-white/5">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-sm text-white/70 hover:text-white hover:border-white/20 transition-all">
                <FiGithub size={15} /> View GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-sm text-indigo-400 hover:bg-indigo-500/20 transition-all">
                <FiExternalLink size={15} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const { projects } = resumeData as { projects: Project[] }

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-15" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel label="Projects" className="justify-center mb-4" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl lg:text-5xl font-display font-bold mb-4"
          >
            Work that <span className="gradient-text">ships</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-xl mx-auto"
          >
            Production systems with measurable impact. Click any project for the full case study.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onExpand={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
