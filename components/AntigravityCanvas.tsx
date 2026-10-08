'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  baseX: number
  baseY: number
  size: number
  opacity: number
  phase: number
  speed: number
}

export default function AntigravityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const animRef = useRef<number>(0)
  const particlesRef = useRef<Particle[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const COUNT = 900
    const FIELD_STRENGTH = 120   // cursor attraction radius
    const REPEL_RADIUS = 80      // inner repel ring
    const LERP = 0.055           // return-to-base speed
    const PULSE_SPEED = 0.018

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      initParticles()
    }

    const initParticles = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      particlesRef.current = Array.from({ length: COUNT }, () => {
        const x = Math.random() * w
        const y = Math.random() * h
        return {
          x,
          y,
          vx: 0,
          vy: 0,
          baseX: x,
          baseY: y,
          size: Math.random() * 1.5 + 0.4,
          opacity: Math.random() * 0.5 + 0.1,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.5 + 0.5,
        }
      })
    }

    let t = 0
    const animate = () => {
      t += PULSE_SPEED
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight

      ctx.clearRect(0, 0, w, h)

      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      for (const p of particlesRef.current) {
        // Cursor interaction
        const dx = mx - p.x
        const dy = my - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < FIELD_STRENGTH && dist > 0) {
          const force = (FIELD_STRENGTH - dist) / FIELD_STRENGTH
          if (dist < REPEL_RADIUS) {
            // Repel from center
            const repelForce = (REPEL_RADIUS - dist) / REPEL_RADIUS
            p.vx -= (dx / dist) * repelForce * 3.5
            p.vy -= (dy / dist) * repelForce * 3.5
          } else {
            // Attract to ring
            p.vx += (dx / dist) * force * 2.2
            p.vy += (dy / dist) * force * 2.2
          }
        }

        // Gentle drift back to base
        p.vx += (p.baseX - p.x) * LERP
        p.vy += (p.baseY - p.y) * LERP

        // Dampen velocity
        p.vx *= 0.88
        p.vy *= 0.88

        // Move
        p.x += p.vx
        p.y += p.vy

        // Pulse opacity
        const pulse = Math.sin(t * p.speed + p.phase) * 0.15
        const alpha = Math.min(1, Math.max(0, p.opacity + pulse))

        // Size based on velocity
        const vel = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        const size = p.size + vel * 0.15

        // Color: violet to indigo gradient based on position
        const xRatio = p.x / w
        const yRatio = p.y / h
        const r = Math.round(100 + xRatio * 60)
        const g = Math.round(40 + yRatio * 30)
        const b = Math.round(220 + xRatio * 35)

        ctx.beginPath()
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`
        ctx.fill()
      }

      animRef.current = requestAnimationFrame(animate)
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 }
    }

    resize()
    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseleave', onMouseLeave)
    animRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60"
      style={{ display: 'block' }}
    />
  )
}
