import { motion } from 'framer-motion'
import resumeData from '@/data/resume-data.json'
import SectionLabel from '@/components/ui/SectionLabel'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } },
}

export default function About() {
  const { personal, differentiation } = resumeData

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: bio */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel label="About" className="mb-6" />
            </motion.div>
            <motion.h2
              variants={itemVariants}
              className="text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight"
            >
              Building where{' '}
              <span className="gradient-text">AI meets the web</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-white/50 leading-relaxed text-lg mb-8"
            >
              {personal.bio}
            </motion.p>

            {/* Experience & Education */}
            <motion.div variants={itemVariants} className="space-y-3">
              {resumeData.experience.map((exp) => (
                <div key={exp.company} className="flex items-start gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02]">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-white/80 font-medium text-sm">{exp.role}</p>
                    <p className="text-white/40 text-xs font-mono">{exp.company} · {exp.duration}</p>
                  </div>
                </div>
              ))}
              {resumeData.education.map((edu) => (
                <div key={edu.institution} className="flex items-start gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02]">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-white/80 font-medium text-sm">{edu.degree}</p>
                    <p className="text-white/40 text-xs font-mono">
                      {edu.institution} · CGPA {edu.cgpa}
                      {edu.current && <span className="ml-2 text-emerald-400">● Current</span>}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: differentiators */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {differentiation.map((diff, i) => (
              <motion.div
                key={diff.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, borderColor: 'rgba(99,102,241,0.3)' }}
                className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] cursor-default"
                data-cursor-hover
              >
                <div className="text-3xl mb-3">{diff.emoji}</div>
                <h3 className="font-display font-semibold text-white mb-2 text-sm">{diff.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{diff.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
