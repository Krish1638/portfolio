import { useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'outline' | 'ghost'
  strength?: number
}

export default function MagneticButton({
  children,
  className,
  onClick,
  href,
  variant = 'primary',
  strength = 0.4,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setPosition({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    })
  }

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 })

  const baseClasses = cn(
    'relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 select-none overflow-hidden',
    variant === 'primary' && [
      'text-white font-semibold',
      'bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600',
      'shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40',
      'before:absolute before:inset-0 before:bg-white/0 hover:before:bg-white/[0.05] before:transition-colors',
    ],
    variant === 'outline' && [
      'text-white border border-white/10 hover:border-indigo-500/50',
      'bg-transparent hover:bg-indigo-500/5',
    ],
    variant === 'ghost' && 'text-white/70 hover:text-white',
    className
  )

  const content = (
    <motion.div
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor-hover
    >
      <span className={baseClasses}>{children}</span>
    </motion.div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return <button onClick={onClick}>{content}</button>
}
