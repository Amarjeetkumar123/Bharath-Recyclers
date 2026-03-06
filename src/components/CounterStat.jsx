import { useEffect, useRef, useState } from 'react'

export default function CounterStat({ target, suffix = '', label }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [value, setValue] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) {
      return undefined
    }

    if (prefersReducedMotion) {
      return undefined
    }

    let animationFrame = null

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          const duration = 2000
          const start = performance.now()

          const step = (time) => {
            const progress = Math.min((time - start) / duration, 1)
            setValue(Math.floor(progress * target))
            if (progress < 1) {
              animationFrame = requestAnimationFrame(step)
            }
          }

          animationFrame = requestAnimationFrame(step)
          observer.disconnect()
        })
      },
      { threshold: 0.35 },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [prefersReducedMotion, target])

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-border bg-surface px-6 py-8 text-center shadow-[0_0_20px_rgba(74,222,128,0.08)]"
    >
      <div className="font-heading text-4xl text-accent-green">
        {(prefersReducedMotion ? target : value).toLocaleString()}+
      </div>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-accent-gold">{suffix}</p>
      <p className="mt-3 text-text-secondary">{label}</p>
    </div>
  )
}
