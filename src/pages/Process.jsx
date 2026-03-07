import { Leaf, Minus, Plus, Recycle, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import collectionProcessingImage from '../assets/collection-and-processing-image.webp'
import collectionTransportImage from '../assets/collection-and-transportation.webp'
import sortingDismantlingImage from '../assets/Sorting-and-Dismantling.webp'
import shreddingSeparationImage from '../assets/Shredding-&-Separation.webp'
import hazardousHandlingImage from '../assets/Hazardous-Material-Handling.webp'
import refiningRecyclingImage from '../assets/Refining-&-Recycling.webp'
import responsibleDisposalImage from '../assets/Responsible-Disposal.webp'
import reuseManufacturingImage from '../assets/Reuse-&-Manufacturing.webp'
import environmentalBenefitsImage from '../assets/environmental-benefits.webp'
import recyclingReuseImage from '../assets/A-high-tech-e-waste-recycling-and-reuse-facility.-Recovered-materials-such-as-metals-plastics-and-glass-are-being-processed-for-refining.-Machines-a-1024x585.webp'
import processHeroImage from '../assets/hero-e-waste-slide-3.webp'
import ParticleCanvas from '../components/ParticleCanvas.jsx'
import useScrollAnimation from '../hooks/useScrollAnimation.js'
import { BUSINESS } from '../utils/constants.js'

const TIMELINE_PHASES = [
  {
    title: 'Initially',
    background: 'bg-surface-soft',
    steps: [
      {
        number: '01',
        title: 'Collection & Transportation',
        image: collectionTransportImage,
        alt: 'Collection and transportation of e-waste',
        icon: '♻',
        text: 'E-waste is collected from designated drop-off points, businesses, and individuals. Transported to recycling facilities for further processing.',
      },
      {
        number: '02',
        title: 'Sorting & Dismantling',
        image: sortingDismantlingImage,
        alt: 'Sorting and dismantling of electronics',
        icon: '♻',
        text: 'Collected e-waste is manually sorted to separate reusable components. Circuit boards, batteries, and screens are dismantled for further treatment.',
      },
      {
        number: '03',
        title: 'Shredding & Separation',
        image: shreddingSeparationImage,
        alt: 'Shredding and separation of e-waste materials',
        icon: '♻',
        text: 'Larger electronic devices are shredded into smaller pieces. Magnetic and water-based separation extract metals, plastics, and glass.',
      },
      {
        number: '04',
        title: 'Hazardous Material Handling',
        image: hazardousHandlingImage,
        alt: 'Hazardous material handling in e-waste process',
        icon: '♻',
        text: 'Toxic substances like mercury, lead, and cadmium are carefully extracted and safely disposed of following environmental guidelines.',
      },
    ],
  },
  {
    title: 'Middle',
    background: 'bg-surface',
    steps: [
      {
        number: '05',
        title: 'Refining & Recycling',
        image: refiningRecyclingImage,
        alt: 'Refining and recycling recovered materials',
        icon: '♻',
        text: 'Recovered materials including gold, silver, and copper are processed and refined for reuse in new electronic products.',
      },
      {
        number: '06',
        title: 'Responsible Disposal',
        image: responsibleDisposalImage,
        alt: 'Responsible disposal of residual waste',
        icon: '♻',
        text: 'Non-recyclable or residual waste is disposed of safely, ensuring minimal environmental impact.',
      },
      {
        number: '07',
        title: 'Reuse & Manufacturing',
        image: reuseManufacturingImage,
        alt: 'Recycled materials reused in manufacturing',
        icon: '♻',
        text: 'Recycled materials are sent to manufacturers to be repurposed into new electronic devices, reducing need for virgin resources.',
      },
      {
        number: '08',
        title: 'Environmental Benefits',
        image: environmentalBenefitsImage,
        alt: 'Environmental benefits of structured e-waste recycling',
        icon: '💡',
        text: 'By following this structured process, e-waste recycling helps conserve resources, reduce pollution, and minimize landfill waste.',
      },
    ],
  },
]

const WHY_CARDS = [
  {
    icon: ShieldCheck,
    title: 'Data Security',
    text: 'Certified hard disk shredding and data wiping ensures your sensitive information is permanently destroyed.',
  },
  {
    icon: Leaf,
    title: 'Environmental Compliance',
    text: 'We follow all government e-waste disposal regulations, ensuring zero harmful material reaches landfills.',
  },
  {
    icon: Recycle,
    title: 'Circular Economy',
    text: 'Recovered materials re-enter manufacturing, reducing demand for raw resources and mining activities.',
  },
]

const FAQS = [
  {
    question: 'What types of e-waste do you accept?',
    answer:
      'We accept laptops, computers, monitors, mobile phones, batteries, cables, hard disks, circuit boards, printers, copiers, projectors, and all other electrical/electronic equipment.',
  },
  {
    question: 'Is the pickup service really free?',
    answer:
      'Yes! Our door-to-door pickup service is completely free of charge for residential and corporate clients in Bengaluru.',
  },
  {
    question: 'How is our data destroyed?',
    answer:
      'We use certified data wiping software and physical hard disk shredding to ensure complete and permanent data destruction. A certificate of destruction is provided.',
  },
  {
    question: 'Do you provide a recycling certificate?',
    answer:
      'Yes, we issue a recycling certificate after processing your e-waste, useful for CSR compliance and audit documentation.',
  },
  {
    question: 'How long does the process take?',
    answer:
      'Typically 2-5 business days from pickup to processing. Certificate is issued within 7 working days.',
  },
  {
    question: 'Are you government authorized?',
    answer: `Yes, we operate as an MSME-registered enterprise under Shree Varahi Global Enterprises with GSTIN: ${BUSINESS.GSTIN}.`,
  },
]

export default function ProcessPage() {
  useScrollAnimation()

  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const phaseRefs = useRef([])
  const [visiblePhases, setVisiblePhases] = useState(() =>
    TIMELINE_PHASES.map(() => prefersReducedMotion),
  )
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          const phaseIndex = Number(entry.target.getAttribute('data-phase-index'))
          setVisiblePhases((prev) => prev.map((value, idx) => (idx === phaseIndex ? true : value)))
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.25 },
    )

    phaseRefs.current.forEach((phaseElement, index) => {
      if (!phaseElement) {
        return
      }
      phaseElement.setAttribute('data-phase-index', String(index))
      observer.observe(phaseElement)
    })

    return () => observer.disconnect()
  }, [prefersReducedMotion])

  return (
    <div className="page-shell bg-background text-text-primary">
      <section className="relative min-h-[40vh] overflow-hidden border-b border-border bg-surface-soft px-4 pb-16 pt-44 sm:px-6 lg:px-8">
        <img
          src={processHeroImage}
          alt="E-waste recycling process"
          className="absolute inset-0 h-full w-full object-cover opacity-92 contrast-[1.08] saturate-[1.08]"
        />
        <div className="absolute inset-0 opacity-32">
          <ParticleCanvas />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgba(0,0,0,0.14),rgba(0,0,0,0.58)_72%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/58 via-black/50 to-black/68" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p data-animate="down" className="reveal text-sm text-white/90 [text-shadow:0_2px_12px_rgba(0,0,0,0.65)]">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>{' '}
            <span className="mx-2">&gt;</span>
            <span>Process</span>
          </p>

          <h1
            data-animate="down"
            data-delay="120"
            className="reveal mt-4 font-heading text-4xl text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.55)] sm:text-5xl"
          >
            HOW IT WORKS
          </h1>

          <p
            data-animate="up"
            data-delay="220"
            className="reveal mt-4 text-base text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.65)] sm:text-lg"
          >
            Our step-by-step e-waste recycling process
          </p>
        </div>
      </section>

      <section className="bg-surface px-4 py-[60px] sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-[800px] text-center">
          <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Our Process</h2>
          <p className="mt-5 leading-relaxed text-text-secondary">
            E-waste recycling is essential for reducing environmental impact and recovering valuable materials. The
            process involves collecting discarded electronics, sorting and dismantling components, safely handling
            hazardous materials, and refining recovered resources for reuse in new products.
          </p>
        </div>
      </section>

      <section className="bg-surface-soft px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div data-animate="left" className="reveal">
            <h2 className="font-heading text-3xl text-primary sm:text-4xl">Collection &amp; Processing</h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary">
              The first step in the e-waste recycling process is collecting discarded electronic devices from households,
              businesses, and drop-off centers. Each batch is logged, categorized, and routed to secure processing
              facilities.
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              Once received, equipment is inspected for reuse potential, dismantling requirements, and safe handling
              protocols so every material follows the right path from day one.
            </p>
          </div>

          <div data-animate="up" data-delay="200" className="reveal">
            <img
              src={collectionProcessingImage}
              alt="Collection and processing facility"
              loading="lazy"
              className="w-full rounded-xl border border-border object-cover shadow-[0_0_30px_rgba(34,165,89,0.15)]"
            />
          </div>
        </div>
      </section>

      {TIMELINE_PHASES.map((phase, phaseIndex) => (
        <section key={phase.title} className={`${phase.background} px-4 py-20 sm:px-6 lg:px-8`}>
          <div className="mx-auto max-w-6xl">
            <div data-animate="down" className="reveal text-center">
              <span className="inline-block rounded-full border border-accent-gold/60 bg-accent-gold/10 px-5 py-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-accent-gold">
                {phase.title}
              </span>
            </div>

            <div
              ref={(node) => {
                phaseRefs.current[phaseIndex] = node
              }}
              className="relative mt-12"
            >
              <div
                className={`absolute left-1/2 hidden h-full w-px -translate-x-1/2 bg-primary/45 transition-transform duration-900 md:block ${
                  visiblePhases[phaseIndex] ? 'scale-y-100' : 'scale-y-0'
                } origin-top`}
              />

              <div className="space-y-8 md:space-y-12">
                {phase.steps.map((step, stepIndex) => {
                  const isLeft = stepIndex % 2 === 0

                  return (
                    <div
                      key={step.number}
                      data-animate={isLeft ? 'left' : 'right'}
                      data-delay={stepIndex * 150}
                      className={`reveal relative md:w-1/2 ${
                        isLeft ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'
                      }`}
                    >
                      <div className="absolute left-1/2 top-8 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-primary bg-surface text-base text-primary md:flex">
                        {step.icon}
                      </div>

                      <article className="rounded-xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_25px_rgba(34,165,89,0.16)]">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <h3 className="font-heading text-2xl text-text-primary">{step.title}</h3>
                          <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                            {step.number}
                            {step.number === '08' && <span aria-hidden="true">💡</span>}
                          </span>
                        </div>

                        <img
                          src={step.image}
                          alt={step.alt}
                          loading="lazy"
                          className="h-52 w-full rounded-lg border border-border object-cover"
                        />

                        <p className="mt-4 leading-relaxed text-text-secondary">{step.text}</p>
                      </article>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-surface-soft px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div data-animate="left" data-delay="140" className="reveal">
            <img
              src={recyclingReuseImage}
              alt="Recycling and reuse facility"
              loading="lazy"
              className="w-full rounded-xl border border-border object-cover shadow-[0_0_30px_rgba(34,165,89,0.15)]"
            />
          </div>

          <div data-animate="right" className="reveal">
            <h2 className="font-heading text-3xl text-primary sm:text-4xl">Recycling &amp; Reuse</h2>
            <p className="mt-5 leading-relaxed text-text-secondary">
              After collection and processing, the next phase focuses on refining recovered materials and repurposing
              them for future use. Metals, plastics, and glass are separated and sent through controlled recovery flows.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              Valuable outputs are then supplied back to manufacturers, reducing dependence on virgin raw materials and
              strengthening a circular, low-waste supply chain.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Why Our Process Matters</h2>
          </div>

          <div data-stagger="110" className="mt-10 grid gap-5 md:grid-cols-3">
            {WHY_CARDS.map((card) => (
              <article
                key={card.title}
                data-animate="up"
                className="reveal group rounded-xl border border-border bg-surface px-6 py-8 transition hover:border-primary hover:shadow-[0_0_25px_rgba(34,165,89,0.15)]"
              >
                <card.icon className="h-9 w-9 text-primary transition-transform duration-300 group-hover:-translate-y-1" />
                <h3 className="mt-5 font-heading text-2xl text-text-primary">{card.title}</h3>
                <p className="mt-3 text-text-secondary">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-soft px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[800px]">
          <div data-animate="down" className="reveal mb-8 text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Frequently Asked Questions</h2>
          </div>

          <div data-stagger="90" className="rounded-2xl border border-border bg-surface">
            {FAQS.map((item, index) => {
              const isOpen = openFaq === index

              return (
                <article
                  key={item.question}
                  data-animate={index % 2 === 0 ? 'left' : 'right'}
                  className={`border-b border-border px-4 last:border-b-0 sm:px-6 ${
                    isOpen ? 'border-l-[3px] border-l-primary bg-surface-soft' : ''
                  } reveal`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-base font-semibold text-text-primary">{item.question}</span>
                    <span className="text-primary">{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-[320px]' : 'max-h-0'
                    }`}
                  >
                    <p className="pb-5 text-[15px] leading-relaxed text-text-secondary">{item.answer}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-gradient-to-br from-background to-surface-soft px-4 py-20 sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-5xl text-center">
          <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Ready to Recycle the Right Way?</h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-text-secondary sm:text-lg">
            Schedule a free pickup today and join the movement for a cleaner, greener Bengaluru.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="glow-green rounded-full bg-primary px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary-hover"
            >
              Schedule Free Pickup
            </Link>
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-primary px-7 py-3 font-semibold text-primary"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
