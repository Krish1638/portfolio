import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import resumeData from '@/data/resume-data.json'
import SectionLabel from '@/components/ui/SectionLabel'
import { type SkillCategory, type SkillItem } from '@/types'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  name: string
  level: number
  color: string
  category: string
  radius: number
  pulse: number
}

function NeuralCanvas({ skills }: { skills: SkillCategory[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const animRef = useRef<number>(0)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const hoveredRef = useRef<Node | null>(null)
  const [tooltip, setTooltip] = useState<{ node: Node; x: number; y: number } | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      initNodes()
    }

    const initNodes = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight
      const nodes: Node[] = []
      skills.forEach((cat, ci) => {
        const cols = skills.length
        const centerX = ((ci + 0.5) / cols) * w
        const centerY = h / 2
        cat.items.forEach((item, ii) => {
          const angle = (ii / cat.items.length) * Math.PI * 2
          const spread = Math.min(w, h) * 0.12
          nodes.push({
            x: centerX + Math.cos(angle) * spread * (0.5 + Math.random() * 0.5),
            y: centerY + Math.sin(angle) * spread * (0.6 + Math.random() * 0.4) - 20,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            name: item.name,
            level: item.level,
            color: cat.color,
            category: cat.category,
            radius: 4 + (item.level / 100) * 6,
            pulse: Math.random() * Math.PI * 2,
          })
        })
      })
      nodesRef.current = nodes
    }

    const draw = (time: number) => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)
      const nodes = nodesRef.current
      const mx = mouseRef.current.x, my = mouseRef.current.y

      // Update positions (gentle float)
      nodes.forEach((n) => {
        n.pulse += 0.02
        n.x += n.vx + Math.sin(time * 0.001 + n.pulse) * 0.3
        n.y += n.vy + Math.cos(time * 0.0013 + n.pulse) * 0.2
        // Boundary bounce
        if (n.x < 20 || n.x > w - 20) n.vx *= -1
        if (n.y < 20 || n.y > h - 20) n.vy *= -1
        n.x = Math.max(20, Math.min(w - 20, n.x))
        n.y = Math.max(20, Math.min(h - 20, n.y))
      })

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          if (a.category !== b.category) continue
          const dx = a.x - b.x, dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 120
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.25
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `${a.color}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Draw cross-category faint connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          if (a.category === b.category) continue
          const dx = a.x - b.x, dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 80) {
            const alpha = (1 - dist / 80) * 0.06
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(255,255,255,${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      // Draw nodes
      let hoveredNode: Node | null = null
      nodes.forEach((n) => {
        const dx = n.x - mx, dy = n.y - my
        const distToMouse = Math.sqrt(dx * dx + dy * dy)
        const isHovered = distToMouse < n.radius + 12
        if (isHovered) hoveredNode = n

        const pulseScale = 1 + Math.sin(n.pulse) * 0.08
        const r = n.radius * (isHovered ? 1.6 : pulseScale)

        // Glow
        if (isHovered) {
          const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4)
          grd.addColorStop(0, `${n.color}40`)
          grd.addColorStop(1, 'transparent')
          ctx.beginPath()
          ctx.arc(n.x, n.y, r * 4, 0, Math.PI * 2)
          ctx.fillStyle = grd
          ctx.fill()
        }

        // Node body
        ctx.beginPath()
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fillStyle = isHovered ? n.color : `${n.color}90`
        ctx.fill()
        ctx.strokeStyle = `${n.color}60`
        ctx.lineWidth = 1
        ctx.stroke()

        // Level ring
        const startAngle = -Math.PI / 2
        const endAngle = startAngle + (n.level / 100) * Math.PI * 2
        ctx.beginPath()
        ctx.arc(n.x, n.y, r + 3, startAngle, endAngle)
        ctx.strokeStyle = `${n.color}50`
        ctx.lineWidth = 1.5
        ctx.stroke()
      })

      if (hoveredNode !== hoveredRef.current) {
        hoveredRef.current = hoveredNode
        if (hoveredNode) {
          setTooltip({ node: hoveredNode, x: (hoveredNode as Node).x, y: (hoveredNode as Node).y })
        } else {
          setTooltip(null)
        }
      }

      animRef.current = requestAnimationFrame(draw)
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }

    resize()
    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', handleMouseMove)
    animRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouseMove)
    }
  }, [skills])

  return (
    <div className="relative w-full h-[420px] sm:h-[480px]">
      <canvas ref={canvasRef} className="w-full h-full" />
      {tooltip && (
        <div
          className="absolute pointer-events-none transform -translate-x-1/2 -translate-y-full -mt-3 z-10"
          style={{ left: tooltip.x, top: tooltip.y - 16 }}
        >
          <div
            className="px-3 py-2 rounded-lg border text-xs font-mono whitespace-nowrap"
            style={{
              background: 'rgba(13,13,24,0.95)',
              borderColor: `${tooltip.node.color}40`,
              color: tooltip.node.color,
            }}
          >
            <div className="font-semibold">{tooltip.node.name}</div>
            <div className="text-white/40">{tooltip.node.category} · {tooltip.node.level}%</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Skills() {
  const { skills } = resumeData as { skills: SkillCategory[] }

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-15" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel label="Skills" className="justify-center mb-4" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl lg:text-5xl font-display font-bold mb-4"
          >
            Tech <span className="gradient-text">Ecosystem</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-xl mx-auto"
          >
            Hover over nodes to explore. Node size = proficiency. Ring = expertise level.
          </motion.p>
        </div>

        {/* Neural network canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl border border-white/[0.06] overflow-hidden"
          style={{ background: 'rgba(13,13,24,0.5)' }}
        >
          <NeuralCanvas skills={skills} />
        </motion.div>

        {/* Category legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          {skills.map((cat) => (
            <div key={cat.category} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: cat.color }} />
              <span className="text-xs font-mono text-white/50">{cat.category}</span>
            </div>
          ))}
        </motion.div>

        {/* Skill categories grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-12">
          {skills.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.08, duration: 0.6 }}
              className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                <span className="text-xs font-mono font-medium text-white/60">{cat.category}</span>
              </div>
              <div className="space-y-2">
                {cat.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-white/60">{item.name}</span>
                      <span className="text-[10px] font-mono" style={{ color: cat.color }}>{item.level}%</span>
                    </div>
                    <div className="h-0.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: ci * 0.08 + 0.3, duration: 0.8, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: cat.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
