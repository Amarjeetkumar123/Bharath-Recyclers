import { useEffect } from 'react'

export default function useScrollAnimation() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-animate]'))
    if (elements.length === 0) {
      return undefined
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const staggerGroups = Array.from(document.querySelectorAll('[data-stagger]'))
    staggerGroups.forEach((group) => {
      const step = Number(group.dataset.stagger || 90)
      const targets = Array.from(group.querySelectorAll('[data-animate]')).filter(
        (target) => target.closest('[data-stagger]') === group,
      )
      targets.forEach((target, index) => {
        if (target.dataset.delay !== undefined) {
          return
        }
        target.dataset.delay = String(index * step)
      })
    })

    elements.forEach((element) => {
      const delay = Number(element.dataset.delay || 0)
      element.style.setProperty('--reveal-delay', `${delay}ms`)
    })

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible', 'animate-in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible', 'animate-in')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
    }
  }, [])
}
