import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import bannerImage from '../assets/ewaste-banner1-r5dho8rxrzg1vd0iq5mo33mdaghzikbfjuer758re4.webp'

const WORDS = ['Recycling', 'E-Waste Management', 'Sustainable Solutions']
const HIGHLIGHTS = ['Free Pickup in Bengaluru', 'Certified Data Handling', 'Compliance-First Recycling']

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
    <section className="relative w-full overflow-hidden">
      <img src={bannerImage} alt="Modern e-waste recycling operations" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-text-primary/82 via-text-primary/70 to-text-primary/55" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(201,162,39,0.26),transparent_45%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8 lg:px-8">
        <div>
          <p className="ui-badge border-white/30 bg-white/10 text-white">Trusted Eco Partner</p>

          <h3 className="mt-4 font-heading text-3xl leading-tight text-white sm:text-4xl">
            We are leading{' '}
            <span key={WORDS[index]} className="word-swap inline-block text-accent-gold-soft">
              {WORDS[index]}
            </span>{' '}
            Solutions
          </h3>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            From doorstep pickup to secure downstream processing, we deliver an end-to-end e-waste workflow designed
            for homes, offices, institutions, and compliance-driven organizations.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {HIGHLIGHTS.map((item) => (
              <span key={item} className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/95">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/services" className="btn-primary">
              Explore Services <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
            <Link
              to="/process"
              className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-5 py-2.5 font-semibold text-white transition hover:bg-white/18"
            >
              View Process
            </Link>
          </div>
        </div>

        <aside className="rounded-2xl border border-white/24 bg-white/10 p-5 backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">Why Businesses Choose Us</p>
          <ul className="mt-4 space-y-3">
            <li className="flex items-start gap-2 text-sm text-white/95">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold-soft" />
              Safe handling and traceable workflows for sensitive e-waste.
            </li>
            <li className="flex items-start gap-2 text-sm text-white/95">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold-soft" />
              Fast pickup scheduling with dedicated support.
            </li>
            <li className="flex items-start gap-2 text-sm text-white/95">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold-soft" />
              Compliance-ready processing and environmental accountability.
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
