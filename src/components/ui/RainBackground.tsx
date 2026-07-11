'use client'
import { useEffect, useRef } from 'react'

interface Drop {
  x: number
  y: number
  speed: number
  length: number
  opacity: number
  width: number
}

export function RainBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let drops: Drop[] = []

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      initDrops()
    }

    const initDrops = () => {
      const count = Math.floor(canvas.width / 12)
      drops = Array.from({ length: count }, () => ({
        x:       Math.random() * canvas.width,
        y:       Math.random() * canvas.height,
        speed:   2.5 + Math.random() * 4.5,
        length:  40 + Math.random() * 80,
        opacity: 0.06 + Math.random() * 0.18,
        width:   0.5 + Math.random() * 0.5,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      drops.forEach((d) => {
        const grad = ctx.createLinearGradient(d.x, d.y, d.x - 2, d.y + d.length)
        grad.addColorStop(0, `rgba(147, 197, 253, 0)`)
        grad.addColorStop(0.4, `rgba(147, 197, 253, ${d.opacity})`)
        grad.addColorStop(1, `rgba(147, 197, 253, 0)`)

        ctx.beginPath()
        ctx.strokeStyle = grad
        ctx.lineWidth   = d.width
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - 2, d.y + d.length)
        ctx.stroke()

        d.y += d.speed
        if (d.y > canvas.height + d.length) {
          d.y = -d.length
          d.x = Math.random() * canvas.width
        }
      })

      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity: 0.7 }}
      aria-hidden="true"
    />
  )
}
