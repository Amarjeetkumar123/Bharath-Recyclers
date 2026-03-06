import { useEffect, useMemo, useState } from 'react'

export default function TypewriterHeadline({ lines, className = '', accentClassName = 'text-accent-green' }) {
  const fullText = useMemo(() => lines.join('\n'), [lines])
  const prefersReducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )
  const [index, setIndex] = useState(() => (prefersReducedMotion ? fullText.length : 0))

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setIndex((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(timer)
          return prev
        }
        return prev + 1
      })
    }, 42)

    return () => window.clearInterval(timer)
  }, [fullText, prefersReducedMotion])

  const [lineOne = '', lineTwo = ''] = fullText.slice(0, index).split('\n')
  const isTyping = index < fullText.length

  return (
    <h1 className={`font-heading text-4xl leading-tight text-text-primary sm:text-5xl lg:text-6xl ${className}`}>
      <span>{lineOne}</span>
      <br />
      <span className={accentClassName}>{lineTwo}</span>
      {isTyping && <span className="type-cursor" />}
    </h1>
  )
}
