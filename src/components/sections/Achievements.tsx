import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import resumeData from '@/data/resume-data.json'
import SectionLabel from '@/components/ui/SectionLabel'

function AnimatedCounter({ to, suffix = '', duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)
  const decimals = to % 1 !== 0 ? String(to).split('.')[1]?.length ?? 0 : 0

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const animate = (now: number) => {
            const progress = Math.min((now - start) / (duration * 1000), 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(parseFloat((eased * to).toFixed(decimals)))
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [to, duration, decimals])

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}{suffix}
    </span>
  )
}

export default function Achievements() {
  const { stats, certifications, codingProfiles, education } = resumeData

  return (
    <section id="achievements" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-15" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(99,102,241,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel label="Achievements" className="justify-center mb-4" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl lg:text-5xl font-display font-bold mb-4"
          >
            Numbers that <span className="gradient-text">prove it</span>
          </motion.h2>
        </div>

        {/* Big stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.03, borderColor: 'rgba(99,102,241,0.3)' }}
              className="relative p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] text-center overflow-hidden cursor-default"
              data-cursor-hover
            >
              {/* Background glow */}
              <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(circle at 50% 50%, rgba(99,102,241,0.05), transparent)' }} />
              <div className="relative">
                <div className="text-4xl lg:text-5xl font-display font-bold gradient-text mb-2">
                  <AnimatedCounter to={parseFloat(stat.value)} suffix={stat.suffix} />
                </div>
                <div className="text-white/70 font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-white/30 text-xs font-mono">{stat.description}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Coding profiles */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
          >
            <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Coding Profiles</h3>
            <div className="space-y-3">
              {codingProfiles.map((profile) => (
                <a
                  key={profile.platform}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-white/10 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: profile.color }}
                    />
                    <div>
                      <p className="text-white/80 text-sm font-medium group-hover:text-white transition-colors">{profile.platform}</p>
                      <p className="text-white/30 text-xs font-mono">{profile.detail}</p>
                    </div>
                  </div>
                  <span
                    className="text-sm font-bold font-mono px-2 py-0.5 rounded"
                    style={{ color: profile.color, background: `${profile.color}15` }}
                  >
                    {profile.stats}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
          >
            <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Certifications</h3>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={`${cert.issuer}-${cert.title}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-xl border border-white/5"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                    style={{ background: `${cert.color}18`, color: cert.color, border: `1px solid ${cert.color}30` }}
                  >
                    {cert.issuer.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-white/70 text-sm font-medium leading-tight">{cert.title}</p>
                    <p className="text-white/30 text-xs font-mono mt-0.5" style={{ color: cert.color }}>
                      {cert.issuer}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education & Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
          >
            <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Education</h3>
            {education.map((edu) => (
              <div key={edu.institution}>
                <div
                  className="p-4 rounded-xl mb-4"
                  style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.04))' }}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="text-white/80 font-semibold text-sm leading-tight">{edu.institution}</h4>
                    {edu.current && (
                      <span className="flex-shrink-0 inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 px-1.5 py-0.5 rounded-full">
                        <span className="w-1 h-1 rounded-full bg-emerald-400" />
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-indigo-400/70 text-xs font-mono mb-1">{edu.degree}</p>
                  <p className="text-white/30 text-xs font-mono">{edu.duration} · {edu.location}</p>
                </div>
                <div className="text-center p-4 rounded-xl border border-indigo-500/20"
                  style={{ background: 'rgba(99,102,241,0.04)' }}>
                  <div className="text-4xl font-display font-bold gradient-text mb-1">
                    <AnimatedCounter to={edu.cgpa} suffix="" duration={2} />
                    <span className="text-2xl text-white/30">/10</span>
                  </div>
                  <div className="text-white/40 text-xs font-mono">CGPA Score × 100</div>
                  <div className="mt-2 flex justify-center">
                    <div className="w-32 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${edu.cgpa * 10}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 1.2, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6)' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
