import { useEffect, useState } from 'react'

const WORDS = ['Recycling', 'E-Waste Management', 'Sustainable Solutions']

export default function RotatingBanner() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length)
    }, 2500)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="rounded-3xl border border-border bg-surface px-6 py-14 text-center">
      <p className="font-heading text-2xl text-text-primary sm:text-3xl lg:text-4xl">
        We are leading{' '}
        <span key={WORDS[index]} className="word-swap inline-block text-accent-green">
          {WORDS[index]}
        </span>{' '}
        Solutions
      </p>
    </div>
  )
}
