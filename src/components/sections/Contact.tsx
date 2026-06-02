import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiSend, FiCheck } from 'react-icons/fi'
import resumeData from '@/data/resume-data.json'
import SectionLabel from '@/components/ui/SectionLabel'
import MagneticButton from '@/components/ui/MagneticButton'

export default function Contact() {
  const { personal } = resumeData
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    // Simulate form submission (replace with actual endpoint)
    await new Promise((r) => setTimeout(r, 1500))
    setSending(false)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  const socials = [
    { icon: FiGithub, label: 'GitHub', url: personal.github, handle: '@Singh543214' },
    { icon: FiLinkedin, label: 'LinkedIn', url: personal.linkedin, handle: 'prince-kumar-singh' },
    { icon: FiMail, label: 'Email', url: `mailto:${personal.email}`, handle: personal.email },
  ]

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-overlay opacity-15" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 80%, rgba(99,102,241,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel label="Contact" className="justify-center mb-4" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl lg:text-5xl font-display font-bold mb-4"
          >
            Let's <span className="gradient-text">build together</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-lg mx-auto"
          >
            Open to full-time roles, internships, freelance projects, and interesting conversations.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Jane Smith' },
                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@company.com' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={form[field.name as keyof typeof form]}
                    onChange={(e) => setForm((f) => ({ ...f, [field.name]: e.target.value }))}
                    placeholder={field.placeholder}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-white/[0.06] bg-white/[0.03] text-white/80 placeholder-white/20 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/[0.03] transition-all"
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-white/[0.06] bg-white/[0.03] text-white/80 placeholder-white/20 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/[0.03] transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={sending || sent}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-hover
                className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 flex items-center justify-center gap-2 disabled:opacity-60 transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30"
              >
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.span key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <FiCheck size={16} /> Message Sent!
                    </motion.span>
                  ) : sending ? (
                    <motion.span key="sending" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Sending...
                    </motion.span>
                  ) : (
                    <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <FiSend size={16} /> Send Message
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </motion.div>

          {/* Right: social + info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Quick contact */}
            <div>
              <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4">Connect</h3>
              <div className="space-y-3">
                {socials.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    data-cursor-hover
                    className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.06] hover:border-indigo-500/30 bg-white/[0.01] hover:bg-indigo-500/[0.03] transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/50 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all">
                      <social.icon size={18} />
                    </div>
                    <div>
                      <p className="text-white/70 font-medium text-sm group-hover:text-white transition-colors">{social.label}</p>
                      <p className="text-white/30 text-xs font-mono">{social.handle}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
              <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-2">Location</p>
              <p className="text-white/70 font-medium">📍 {personal.location}</p>
              <p className="text-white/30 text-xs mt-1">IST (UTC+5:30) · Available for remote worldwide</p>
            </div>

            {/* Resume download */}
            <div
              className="p-5 rounded-xl border border-indigo-500/20"
              style={{ background: 'rgba(99,102,241,0.04)' }}
            >
              <p className="text-white/60 text-sm mb-3">Prefer to read a document? My resume covers everything.</p>
              <MagneticButton
                href={personal.resumeUrl}
                variant="outline"
                className="text-sm"
              >
                Download Resume (PDF)
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
