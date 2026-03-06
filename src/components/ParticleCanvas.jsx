import { useEffect, useRef } from 'react'

const SYMBOLS = ['♻', '•', '•', '•', '•', '•']

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return undefined
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return undefined
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const particleCount = 60
    let rafId = null

    const particles = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    const spawnParticles = () => {
      particles.length = 0
      for (let i = 0; i < particleCount; i += 1) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          size: Math.random() * 2 + 1,
          symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          glow: Math.random() > 0.85,
        })
      }
    }

    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, index) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) {
          particle.vx *= -1
        }

        if (particle.y < 0 || particle.y > canvas.height) {
          particle.vy *= -1
        }

        if (particle.symbol === '♻') {
          context.fillStyle = 'rgba(74, 222, 128, 0.5)'
          context.font = '14px Syne'
          context.fillText(particle.symbol, particle.x, particle.y)
        } else {
          context.beginPath()
          context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
          context.fillStyle = particle.glow ? 'rgba(212, 175, 55, 0.45)' : 'rgba(74, 222, 128, 0.35)'
          context.fill()
        }

        for (let j = index + 1; j < particles.length; j += 1) {
          const other = particles[j]
          const dx = particle.x - other.x
          const dy = particle.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            context.strokeStyle = `rgba(74, 222, 128, ${(1 - distance / 100) * 0.16})`
            context.lineWidth = 0.6
            context.beginPath()
            context.moveTo(particle.x, particle.y)
            context.lineTo(other.x, other.y)
            context.stroke()
          }
        }
      })

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    resize()
    spawnParticles()
    draw()

    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
