import { motion } from 'framer-motion'

interface SectionLabelProps {
  label: string
  className?: string
}

export default function SectionLabel({ label, className = '' }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <span className="h-px w-8 bg-gradient-to-r from-indigo-500 to-transparent" />
      <span className="text-xs font-mono font-medium tracking-[0.2em] text-indigo-400 uppercase">
        {label}
      </span>
    </motion.div>
  )
}
