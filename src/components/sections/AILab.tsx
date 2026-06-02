import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import resumeData from '@/data/resume-data.json'
import SectionLabel from '@/components/ui/SectionLabel'

const icons: Record<string, string> = {
  call: '📞',
  stt: '🎙️',
  embed: '🔢',
  rag: '🗄️',
  llm: '🧠',
  tts: '🔊',
  response: '📡',
}

export default function AILab() {
  const { aiArchitecture } = resumeData
  const lineRef = useRef<SVGSVGElement>(null)

  return (
    <section id="ai-lab" className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(99,102,241,0.04) 0%, transparent 70%)',
        }}
      />
      <div className="absolute inset-0 grid-overlay opacity-15" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel label="AI Lab" className="justify-center mb-4" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl lg:text-5xl font-display font-bold mb-4"
          >
            Inside the{' '}
            <span className="gradient-text">AI Engine</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-2xl mx-auto"
          >
            {aiArchitecture.subtitle}
          </motion.p>
        </div>

        {/* Pipeline visualization */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl border border-white/[0.06] overflow-hidden mb-8"
          style={{ background: 'rgba(13,13,24,0.8)' }}
        >
          {/* Pipeline header */}
          <div className="border-b border-white/5 px-6 py-4 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs font-mono text-white/30">ai-admission-agent / pipeline.py</span>
          </div>

          {/* Pipeline steps — horizontal scroll on mobile */}
          <div className="p-6 lg:p-10 overflow-x-auto">
            <div className="flex items-center gap-0 min-w-max mx-auto">
              {aiArchitecture.pipeline.map((step, i) => (
                <div key={step.id} className="flex items-center">
                  {/* Step card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className="flex flex-col items-center group cursor-default"
                    data-cursor-hover
                  >
                    <div
                      className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-3 border transition-all duration-300"
                      style={{
                        background: `${step.color}10`,
                        borderColor: `${step.color}30`,
                        boxShadow: `0 0 0 0 ${step.color}`,
                      }}
                    >
                      <motion.div
                        animate={{ boxShadow: [`0 0 0 0 ${step.color}40`, `0 0 20px 2px ${step.color}20`, `0 0 0 0 ${step.color}40`] }}
                        transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                        className="absolute inset-0 rounded-2xl"
                      />
                      {icons[step.id] || '⚡'}
                    </div>
                    <div className="text-center w-20">
                      <p className="text-white/80 text-xs font-semibold leading-tight mb-1">{step.label}</p>
                      <p className="text-white/30 text-[10px] font-mono leading-tight">{step.sub}</p>
                    </div>
                    {/* Step number */}
                    <div
                      className="mt-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold"
                      style={{ background: `${step.color}20`, color: step.color }}
                    >
                      {i + 1}
                    </div>
                  </motion.div>

                  {/* Arrow connector */}
                  {i < aiArchitecture.pipeline.length - 1 && (
                    <div className="flex items-start pt-4 px-2 w-10">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.3, duration: 0.4 }}
                        className="w-full h-px origin-left"
                        style={{ background: `linear-gradient(90deg, ${aiArchitecture.pipeline[i].color}60, ${aiArchitecture.pipeline[i + 1].color}60)` }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Key insight */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-6 rounded-2xl border border-indigo-500/20 mb-8 overflow-hidden"
          style={{ background: 'rgba(99,102,241,0.04)' }}
        >
          <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ background: 'linear-gradient(180deg, #6366F1, #8B5CF6)' }} />
          <div className="pl-4">
            <p className="text-xs font-mono text-indigo-400 mb-2 uppercase tracking-widest">Key Architecture Insight</p>
            <p className="text-white/70 leading-relaxed">{aiArchitecture.keyInsight}</p>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Languages', value: aiArchitecture.languages.join(' · '), sub: 'Multilingual Support' },
            { label: 'Training Data', value: aiArchitecture.trainedOn.split('+')[0] + '+', sub: 'Synthetic Conversations' },
            { label: 'Caller Personas', value: String(aiArchitecture.personas), sub: 'Unique Profiles' },
            { label: 'Counseling Steps', value: String(aiArchitecture.steps), sub: 'End-to-End Flow' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] text-center"
            >
              <div className="text-xl font-display font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-white/60 text-xs font-semibold">{stat.label}</div>
              <div className="text-white/30 text-[10px] mt-0.5">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Architecture comparison */}
        <div className="grid sm:grid-cols-2 gap-4 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-5 rounded-xl border border-red-500/10 bg-red-500/[0.03]"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-red-400">✗</span>
              <span className="text-xs font-mono text-red-400/70 uppercase tracking-widest">Standard Approach</span>
            </div>
            <p className="text-sm text-white/40">Fine-tune on facts + conversation → hallucinations on edge cases, expensive retraining when knowledge updates</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-5 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03]"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-emerald-400">✓</span>
              <span className="text-xs font-mono text-emerald-400/70 uppercase tracking-widest">Prince's Architecture</span>
            </div>
            <p className="text-sm text-white/50">Fine-tune only on style + QLoRA → ChromaDB handles facts → zero hallucinations, knowledge updates = just update the vector DB</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
