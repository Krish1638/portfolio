import { motion } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  type?: 'chars' | 'words'
}

const charVariants = {
  hidden: { opacity: 0, y: 30, rotateX: -30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.04,
      duration: 0.6,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
}

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.7,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
}

export default function AnimatedText({
  text,
  className = '',
  delay = 0,
  type = 'chars',
}: AnimatedTextProps) {
  if (type === 'words') {
    const words = text.split(' ')
    return (
      <span className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}>
        {words.map((word, i) => (
          <motion.span
            key={i}
            custom={i + delay / 0.08}
            variants={wordVariants}
            initial="hidden"
            animate="visible"
          >
            {word}
          </motion.span>
        ))}
      </span>
    )
  }

  const chars = text.split('')
  return (
    <span className={`inline-flex ${className}`} style={{ perspective: '800px' }}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          custom={i + delay / 0.04}
          variants={charVariants}
          initial="hidden"
          animate="visible"
          style={{ display: char === ' ' ? 'inline-block' : undefined, minWidth: char === ' ' ? '0.3em' : undefined }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}
