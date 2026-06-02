import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const isMobile = window.matchMedia('(pointer: coarse)').matches
    if (isMobile) return

    let dotX = 0, dotY = 0
    let ringX = 0, ringY = 0
    let animId: number

    const moveDot = (e: MouseEvent) => {
      dotX = e.clientX
      dotY = e.clientY
      setIsVisible(true)
    }

    const animate = () => {
      ringX += (dotX - ringX) * 0.12
      ringY += (dotY - ringY) * 0.12

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`
      }
      animId = requestAnimationFrame(animate)
    }

    const handleHoverIn = () => setIsHovering(true)
    const handleHoverOut = () => setIsHovering(false)
    const handleLeave = () => setIsVisible(false)

    window.addEventListener('mousemove', moveDot)
    document.querySelectorAll('a, button, [data-cursor-hover]').forEach((el) => {
      el.addEventListener('mouseenter', handleHoverIn)
      el.addEventListener('mouseleave', handleHoverOut)
    })
    document.addEventListener('mouseleave', handleLeave)

    animId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', moveDot)
      document.removeEventListener('mouseleave', handleLeave)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          opacity: isVisible ? 1 : 0,
          width: isHovering ? '60px' : '40px',
          height: isHovering ? '60px' : '40px',
          background: isHovering ? 'rgba(99, 102, 241, 0.08)' : 'transparent',
        }}
      />
    </>
  )
}
