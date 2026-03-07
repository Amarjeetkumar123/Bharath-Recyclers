import { ArrowRight, BatteryCharging, HardDrive, Recycle, ShieldCheck } from 'lucide-react'
import cablesImage from '../assets/Electronics.webp'
import pickupImage from '../assets/commercial-garbage-bin-1024x683.jpg'
import servicesHeroImage from '../assets/hero-e-waste-slide-2-scaled.webp'
import batteryImage from '../assets/service-page-batteries.webp'
import ewasteImage from '../assets/service-page-ewaste-aspect-ratio-2000-1200-1024x614-1.webp'
import itadImage from '../assets/service-page-IT-asset-disposition.webp'
import shreddingImage from '../assets/service-page-secure-hard-drive-data-destruction.webp'
import PlaceholderArt from '../components/PlaceholderArt.jsx'
import PageHero from '../components/PageHero.jsx'
import useScrollAnimation from '../hooks/useScrollAnimation.js'
import { BUSINESS, DEVICE_LIST } from '../utils/constants.js'

const SERVICES = [
  {
    title: 'Electrical & Electronic Recycling',
    icon: Recycle,
    image: ewasteImage,
    description:
      'Hazardous materials such as lead, mercury and cadmium require controlled treatment. We provide collection, segregation and compliant handover for safe processing.',
    points: ['Collection & segregation', 'Authorized recycler network', 'Compliance-ready documentation'],
  },
  {
    title: 'Hard Disk Shredding',
    icon: HardDrive,
    image: shreddingImage,
    description:
      'When sensitive data is involved, physical destruction and sanitization are non-negotiable. Our workflow ensures secure destruction before recycling.',
    points: ['On-site and off-site options', 'Secure chain-of-custody', 'Certificate-ready processing'],
  },
  {
    title: 'IT Asset Disposition (ITAD)',
    icon: ShieldCheck,
    image: itadImage,
    description:
      'An assessment of IT assets is conducted to determine value, condition and disposition path. Assets are refurbished, redeployed or recycled responsibly.',
    points: ['Asset condition assessment', 'Recovery and remarketing options', 'Lifecycle and data governance support'],
  },
  {
    title: 'Battery Recycling',
    icon: BatteryCharging,
    image: batteryImage,
    description:
      'Improper battery disposal increases toxic load in landfills. We support safe storage, collection and compliant disposal of all major battery types.',
    points: ['Lithium-ion and lead-acid coverage', 'Safe packaging and transport', 'Environmental compliance focus'],
  },
]

const cableTypes = [
  ['Copper Cables', 'Material-rich cables recovered and routed for smelting/reuse.'],
  ['Aluminum Cables', 'Bulk collection and recycling through approved channels.'],
  ['Fiber Optic', 'Component-level handling for safe material recovery.'],
  ['Coaxial', 'Insulation and conductor separation with safe disposal.'],
  ['Power Cords', 'Mixed-source cord recycling for offices and institutions.'],
]

const pickupTypes = [
  ['Paper', 'Office files and paper waste pickup.'],
  ['Plastic', 'Category-based collection for downstream processors.'],
  ['Metal', 'Scrap handling and recovery support.'],
  ['Glass', 'Safe collection and transport.'],
  ['Electronics', 'All common e-waste categories accepted.'],
]

const acceptIcons = {
  Laptops: '💻',
  Computers: '🖥️',
  'Fax Machines': '📠',
  Keyboards: '⌨️',
  Copiers: '🖨️',
  Cassettes: '📼',
  Cables: '🔌',
  Telephones: '☎️',
  'Disk Drives': '💽',
  'Lights & Bulbs': '💡',
  Monitors: '🖥️',
  Projectors: '📽️',
  Modems: '📡',
  'Circuit Boards': '🧩',
}

export default function ServicesPage() {
  useScrollAnimation()

  return (
    <div className="page-shell">
      <PageHero
        title="OUR SERVICES"
        subtitle="Comprehensive E-Waste Solutions for Individuals, Businesses and Government Organizations."
        backgroundImage={servicesHeroImage}
        backgroundAlt="Industrial e-waste containers and recycling workflow"
      />

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-4xl text-center text-lg leading-relaxed text-text-secondary">
          We offer a variety of IT asset disposition and e-waste recycling services ranging from data sanitization and
          asset recovery to refurbishing and safe disposal.
        </div>
      </section>

      <section className="space-y-10 px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            const reverse = index % 2 === 1

            return (
              <article
                key={service.title}
                data-animate={reverse ? 'right' : 'left'}
                data-delay={index * 110}
                className="reveal overflow-hidden rounded-3xl border border-border bg-surface"
              >
                <div className={`grid gap-0 lg:grid-cols-2 ${reverse ? 'lg:[&>*:first-child]:order-last' : ''}`}>
                  <PlaceholderArt
                    label={`${service.title} Workflow`}
                    image={service.image}
                    alt={service.title}
                    className="rounded-none border-0"
                    priority={index === 0}
                  />

                  <div className="p-7 md:p-9">
                    <Icon className="h-9 w-9 text-primary" />
                    <h3 className="mt-4 font-heading text-3xl text-text-primary">{service.title}</h3>
                    <p className="mt-4 leading-relaxed text-text-secondary">{service.description}</p>
                    <ul className="mt-5 list-disc space-y-2 pl-4 text-sm text-text-secondary">
                      {service.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <a
                      href={BUSINESS.WHATSAPP}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-primary hover:text-primary-hover"
                    >
                      WhatsApp for This Service <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-center">
          <div data-animate="left" className="reveal rounded-3xl border border-border bg-surface-soft p-7">
            <h3 className="font-heading text-3xl text-text-primary">Cables Recycling</h3>
            <p className="mt-3 text-text-secondary">We collect and process all major cable categories responsibly.</p>
            <ul className="mt-5 space-y-3 text-sm text-text-secondary">
              {cableTypes.map(([name, detail]) => (
                <li key={name}>
                  <span className="font-semibold text-primary-hover">{name}: </span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
          <div data-animate="right" className="reveal">
            <PlaceholderArt
              label="Cable Material Recovery"
              image={cablesImage}
              alt="Collected cable bundles for metal recovery"
              className="min-h-[320px]"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-center">
          <div data-animate="left" className="reveal">
            <PlaceholderArt
              label="Free Pickup Across Bengaluru"
              image={pickupImage}
              alt="Commercial waste collection bins"
              className="min-h-[320px]"
            />
          </div>
          <div data-animate="right" className="reveal rounded-3xl border border-border bg-surface p-7">
            <h3 className="font-heading text-3xl text-text-primary">Door-to-Door Pickup</h3>
            <p className="mt-3 text-primary">FREE pickup service available across Bengaluru.</p>
            <ul className="mt-5 space-y-3 text-sm text-text-secondary">
              {pickupTypes.map(([name, detail]) => (
                <li key={name}>
                  <span className="font-semibold text-primary-hover">{name}: </span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">We Accept All of These</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {DEVICE_LIST.map((device, index) => (
              <div
                key={device}
                data-animate="up"
                data-delay={(index + 1) * 80}
                className="reveal rounded-2xl border border-border bg-surface-soft p-4 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border text-xl">
                  {acceptIcons[device] || '♻️'}
                </div>
                <p className="mt-3 font-heading text-xs text-text-primary sm:text-sm">{device}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-6xl rounded-3xl border border-primary/30 bg-primary/10 p-8 text-center">
          <h3 className="font-heading text-3xl text-text-primary">Ready to Recycle?</h3>
          <p className="mt-3 text-text-secondary">Schedule your free doorstep pickup now.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              WhatsApp Us
            </a>
            <a
              href={`tel:${BUSINESS.PHONE_1}`}
              className="inline-flex items-center justify-center rounded-xl border border-primary px-6 py-3 font-semibold text-primary-hover transition-colors hover:bg-primary/10"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
