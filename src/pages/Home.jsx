import {
  ArrowDown,
  ArrowRight,
  BatteryCharging,
  Building2,
  HardDrive,
  Recycle,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import aboutIntroImage from '../assets/e-waste-mart-about-intro1-removebg-preview.png'
import awarenessImage from '../assets/robot-with-trash-recycle-symbol-min-scaled-1-1024x569.jpg'
import goGreenImage from '../assets/go-green-in-2025-banner.jpg'
import cableRecyclingImage from '../assets/searvice-page-Cables-Recycling.webp'
import materialAcceptImage from '../assets/material-we-accept-image.png'
import pickupServiceImage from '../assets/service-page-door-to-door-recycling.webp'
import serviceBatteryImage from '../assets/service-page-batteries.webp'
import serviceEwasteImage from '../assets/service-page-ewaste-aspect-ratio-2000-1200-1024x614-1.webp'
import serviceItadImage from '../assets/service-page-IT-asset-disposition.webp'
import serviceShreddingImage from '../assets/service-page-secure-hard-drive-data-destruction.webp'
import heroSlideOne from '../assets/hero-e-waste-slide-1.webp'
import heroSlideTwo from '../assets/hero-e-waste-slide-2-scaled.webp'
import heroSlideThree from '../assets/hero-e-waste-slide-3.webp'
import heroSlideFour from '../assets/hero-A-massive-pile-of-electronic-waste-including-old-computers-smartphones-circuit-boards-and-tangled-cables.-The-scene-is-cluttered-with-broken-keybo-slide-4.webp'
import biomedicalIcon from '../assets/Biomedical_Icon.png'
import hazardousIcon from '../assets/Hazardous_icon.png'
import municipalIcon from '../assets/Municipal_icon.png'
import recyclingIcon from '../assets/Recycling_Icon.png'
import ParticleCanvas from '../components/ParticleCanvas.jsx'
import RotatingBanner from '../components/RotatingBanner.jsx'
import TypewriterHeadline from '../components/TypewriterHeadline.jsx'
import useScrollAnimation from '../hooks/useScrollAnimation.js'
import { BUSINESS, DEVICE_LIST } from '../utils/constants.js'

const HANDLE_CATEGORIES = [
  {
    icon: municipalIcon,
    iconAlt: 'Municipal category icon',
    title: 'Municipal',
    subtitle: 'Clean India with smart solutions',
  },
  {
    icon: hazardousIcon,
    iconAlt: 'Hazardous category icon',
    title: 'Hazardous',
    subtitle: 'Logistics and safe processing',
  },
  {
    icon: recyclingIcon,
    iconAlt: 'Recycling category icon',
    title: 'Recycling',
    subtitle: 'Strides towards sustainability',
  },
  {
    icon: biomedicalIcon,
    iconAlt: 'Biomedical category icon',
    title: 'Biomedical',
    subtitle: 'Safe transportation and disposal',
  },
]

const SERVICES = [
  {
    icon: Recycle,
    title: 'Electrical & Electronic Recycling',
    description: 'Hazardous materials like lead, mercury, cadmium are safely handled and recovered.',
    image: serviceEwasteImage,
    imageAlt: 'Electrical and electronic waste sorted for recycling',
  },
  {
    icon: HardDrive,
    title: 'Hard Disk Shredding',
    description: 'Certified data destruction for strict security compliance and peace of mind.',
    image: serviceShreddingImage,
    imageAlt: 'Secure hard disk shredding for data destruction',
  },
  {
    icon: ShieldCheck,
    title: 'IT Asset Disposition (ITAD)',
    description: 'Full lifecycle IT asset assessment, data sanitization and value recovery.',
    image: serviceItadImage,
    imageAlt: 'IT asset disposition workflow and secure handling',
  },
  {
    icon: BatteryCharging,
    title: 'Battery Recycling',
    description: 'Safe and compliant disposal of lithium, lead-acid and mixed battery types.',
    image: serviceBatteryImage,
    imageAlt: 'Battery collection and recycling process',
  },
]

const deviceIcons = {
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

const cableTypes = [
  ['Copper Cables', 'High-value metal extraction and reuse through authorized channels.'],
  ['Aluminum Cables', 'Sorted and processed for secondary metal recovery.'],
  ['Fiber Optic', 'Safe dismantling and component-level segregation.'],
  ['Coaxial', 'Recyclable sheath and conductor recovery with compliance.'],
  ['Power Cords', 'Bulk collection and sorting for responsible recycling.'],
]

const pickupTypes = [
  ['Paper', 'Office paper and records disposal support.'],
  ['Plastic', 'Segregated pickup with sustainable processing.'],
  ['Metal', 'Scrap handling and traceable recycling chain.'],
  ['Glass', 'Safe collection and recycling partner routing.'],
  ['Electronics', 'All major household and office e-waste categories.'],
]

const VALUE_PILLARS = [
  {
    icon: Truck,
    title: 'Free Pickup',
    text: 'Doorstep collection across Bengaluru with scheduled slots.',
  },
  {
    icon: ShieldCheck,
    title: 'Data Safety',
    text: 'Sanitization and shredding workflows with traceable handling.',
  },
  {
    icon: Recycle,
    title: 'Circular Recovery',
    text: 'Recovered materials routed back into responsible manufacturing.',
  },
]

const HERO_SLIDES = [
  { src: heroSlideOne, alt: 'Stacked electronic waste at an industrial collection site' },
  { src: heroSlideTwo, alt: 'Organized e-waste containers ready for recycling and sorting' },
  { src: heroSlideThree, alt: 'Electronic waste recycling operations and handling process' },
  { src: heroSlideFour, alt: 'Large e-waste pile highlighting urgent responsible disposal needs' },
]

export default function HomePage() {
  useScrollAnimation()
  const prefersReducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5200)

    return () => window.clearInterval(timer)
  }, [prefersReducedMotion])

  return (
    <div className="page-shell bg-background text-text-primary">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-20 pt-44 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover contrast-[1.08] saturate-[1.08] transition-all duration-[1400ms] ease-in-out ${
                index === activeSlide ? 'scale-100 opacity-92' : 'scale-[1.03] opacity-0'
              }`}
            />
          ))}
        </div>
        <div className="absolute inset-0 opacity-32">
          <ParticleCanvas />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgba(0,0,0,0.14),rgba(0,0,0,0.58)_72%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/58 via-black/50 to-black/68" />

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-8">
          <p
            data-animate="down"
            className="reveal is-visible mb-5 rounded-full border border-border bg-background px-4 py-2 text-xs tracking-[0.2em] text-text-primary shadow-[0_10px_28px_rgba(0,0,0,0.38)] sm:text-sm"
          >
            MSME Certified | GST Registered | Bengaluru
          </p>

          <div data-animate="up" className="reveal max-w-4xl">
            <TypewriterHeadline
              lines={[
                'Give Your E-Waste a Second Life –',
                'Recycle for a Sustainable Tomorrow!',
              ]}
              className="text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.55)]"
              accentClassName="text-primary"
            />
          </div>

          <p
            data-animate="up"
            data-delay="180"
            className="reveal mt-6 max-w-3xl text-base leading-relaxed text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.65)] sm:text-lg"
          >
            Bharath Recyclers — Bengaluru&apos;s trusted partner for safe, certified and environmentally
            responsible e-waste recycling.
          </p>

          <div data-animate="up" data-delay="260" className="reveal mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="glow-green rounded-full bg-primary px-6 py-3 font-semibold text-white shadow-[0_8px_26px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Schedule Pickup
            </a>
            <a
              href="#about-intro"
              className="rounded-full border border-border bg-background px-6 py-3 font-semibold text-text-primary shadow-[0_8px_26px_rgba(0,0,0,0.35)] transition hover:bg-surface-soft"
            >
              Learn More <span aria-hidden="true">↓</span>
            </a>
          </div>

          <a href="#about-intro" className="mt-14 inline-flex animate-bounce text-white" aria-label="Scroll">
            <ArrowDown />
          </a>
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-y border-primary/35 bg-text-primary/95 py-3 text-white">
          <div className="marquee">
            <div className="marquee-track text-xs uppercase tracking-[0.2em] sm:text-sm">
              <span>India: 5th Largest E-Waste Producer</span>
              <span>2M+ Tonnes Annually</span>
              <span>30% CAGR Growth</span>
              <span>We&apos;re Part of the Solution</span>
              <span>India: 5th Largest E-Waste Producer</span>
              <span>2M+ Tonnes Annually</span>
              <span>30% CAGR Growth</span>
              <span>We&apos;re Part of the Solution</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about-intro" className="relative overflow-hidden border-t border-border bg-surface-soft px-4 py-24 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="h-full w-full bg-[linear-gradient(to_right,rgba(34,165,89,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,165,89,0.12)_1px,transparent_1px)] bg-[size:34px_34px]" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div data-animate="left" className="reveal">
            <p className="text-sm tracking-[0.2em] text-primary-hover">ABOUT BHARATH RECYCLERS</p>
            <h2 className="mt-4 font-heading text-3xl leading-tight text-text-primary sm:text-5xl">
              Responsible E-Waste Operations Built for Real-World Scale
            </h2>
            <p className="mt-6 leading-relaxed text-text-secondary">
              We manage collection, secure handling, and downstream recycling through a structured workflow tailored for
              homes, corporates, institutions, and government offices.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              With transparent processing and compliance-first execution, we convert discarded electronics into
              recoverable value while reducing harmful landfill impact.
            </p>

            <div data-stagger="90" className="mt-8 grid gap-3 sm:grid-cols-3">
              <div data-animate="up" className="reveal rounded-xl border border-border bg-surface p-3 text-center">
                <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">MSME</p>
                <p className="mt-2 font-semibold text-primary-hover">Certified</p>
              </div>
              <div data-animate="up" className="reveal rounded-xl border border-border bg-surface p-3 text-center">
                <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">GST</p>
                <p className="mt-2 font-semibold text-primary-hover">Registered</p>
              </div>
              <div data-animate="up" className="reveal rounded-xl border border-border bg-surface p-3 text-center">
                <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">Bengaluru</p>
                <p className="mt-2 font-semibold text-primary-hover">Pickup Network</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-primary/70 bg-primary px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5"
              >
                Explore About Us <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS.CERTIFICATE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 font-semibold text-text-primary transition hover:border-primary hover:text-primary-hover"
              >
                {BUSINESS.CERTIFICATE_LABEL}
              </a>
            </div>
          </div>

          <div data-animate="right" className="reveal relative">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-surface-soft shadow-[0_0_0_1px_rgba(34,165,89,0.22),0_18px_34px_rgba(11,31,20,0.12)]">
              <img
                src={aboutIntroImage}
                alt="Certified e-waste segregation and resource recovery"
                loading="eager"
                className="h-full w-full bg-surface-soft p-6 object-contain sm:p-10"
              />
            </div>
            <div className="absolute -left-4 top-6 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary-hover shadow-[0_8px_20px_rgba(11,31,20,0.16)]">
              100% Compliance Route
            </div>
            <div className="absolute -bottom-4 right-5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary-hover shadow-[0_8px_20px_rgba(11,31,20,0.16)]">
              Zero-Landfill Intent
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-soft px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Service Categories We Handle</h2>
            <p className="mx-auto mt-4 max-w-3xl text-text-secondary">
              Multi-stream handling designed for safe logistics, compliant processing, and measurable recovery outcomes.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {HANDLE_CATEGORIES.map((item, index) => (
              <article
                key={item.title}
                data-animate="up"
                data-delay={index * 110}
                className="reveal group rounded-2xl border border-border bg-surface p-6 shadow-[0_0_0_1px_rgba(34,165,89,0.14),0_12px_28px_rgba(11,31,20,0.08)] transition hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_0_2px_rgba(34,165,89,0.32),0_0_30px_rgba(34,165,89,0.18)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface-soft">
                  <img src={item.icon} alt={item.iconAlt} className="h-10 w-10 object-contain" loading="lazy" />
                </div>
                <h3 className="mt-5 font-heading text-2xl text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{item.subtitle}</p>
                <div className="mt-5 h-1 w-14 rounded bg-primary transition-all duration-500 group-hover:w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-soft py-0">
        <div data-animate="up" className="reveal">
          <RotatingBanner />
        </div>
      </section>

      <section className="border-t border-border bg-surface-soft px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div data-animate="left" className="reveal relative overflow-hidden rounded-[2rem] border border-border shadow-[0_0_0_1px_rgba(34,165,89,0.18),0_18px_34px_rgba(11,31,20,0.12)]">
            <img
              src={awarenessImage}
              alt="Awareness visual for responsible electronics disposal"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-text-primary/72 via-text-primary/28 to-transparent" />
            <p className="absolute bottom-5 left-5 rounded-full border border-primary/55 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary-hover">
              30% CAGR E-Waste Growth
            </p>
          </div>

          <div data-animate="right" className="reveal">
            <h2 className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl">
              Recycle Today, Protect Tomorrow
            </h2>
            <p className="mt-5 leading-relaxed text-text-secondary">
              Unmanaged electronics leak hazardous substances into soil and water systems. Our model prioritizes
              collection quality, security controls, and responsible material recovery.
            </p>

            <div data-stagger="100" className="mt-8 grid gap-4 sm:grid-cols-2">
              {VALUE_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon
                const spanClass = index === 2 ? 'sm:col-span-2' : ''

                return (
                  <article
                    key={pillar.title}
                    data-animate="up"
                    className={`reveal rounded-2xl border border-border bg-surface p-4 shadow-[0_0_0_1px_rgba(34,165,89,0.12),0_10px_20px_rgba(11,31,20,0.08)] ${spanClass}`}
                  >
                    <Icon className="h-6 w-6 text-primary" />
                    <h3 className="mt-3 font-heading text-lg text-text-primary">{pillar.title}</h3>
                    <p className="mt-1 text-sm text-text-secondary">{pillar.text}</p>
                  </article>
                )
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={BUSINESS.WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-primary/70 bg-primary px-6 py-3 font-semibold text-white shadow-[0_0_0_1px_rgba(34,165,89,0.3),0_12px_24px_rgba(11,31,20,0.2)] transition hover:-translate-y-0.5"
              >
                WhatsApp Us
              </a>
              <Link
                to="/process"
                className="rounded-full border border-border bg-surface px-6 py-3 font-semibold text-text-primary transition hover:border-primary"
              >
                View Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-soft px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Our Core Services</h2>
            <p className="mx-auto mt-4 max-w-3xl text-text-secondary">
              Service modules designed for households, enterprises, and institutions with secure handling at every step.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SERVICES.map((service, index) => (
              <article
                key={service.title}
                data-animate={index % 2 === 0 ? 'left' : 'right'}
                data-delay={index * 110}
                className="reveal group rounded-3xl border border-border bg-surface p-6 shadow-[0_0_0_1px_rgba(34,165,89,0.12),0_12px_26px_rgba(11,31,20,0.08)] transition hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_0_2px_rgba(34,165,89,0.3),0_0_28px_rgba(34,165,89,0.17)]"
              >
                <div className="overflow-hidden rounded-2xl border border-border">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-start gap-3">
                  <div className="rounded-full border border-primary/50 bg-primary/12 p-2">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl text-text-primary">{service.title}</h3>
                    <p className="mt-2 leading-relaxed text-text-secondary">{service.description}</p>
                  </div>
                </div>
                <a
                  href={BUSINESS.WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary-hover hover:text-primary"
                >
                  Get Service Quote <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <img
          src={materialAcceptImage}
          alt="Accepted e-waste materials"
          loading="lazy"
          className="h-[220px] w-full object-cover sm:h-[300px] lg:h-[360px]"
        />
      </section>

      <section className="border-t border-border bg-surface-soft px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Accepted Device Categories</h2>
            <p className="mx-auto mt-3 max-w-3xl text-text-secondary">
              We support individual users and organizations with broad-category acceptance and responsible processing.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {DEVICE_LIST.map((device, index) => (
              <div
                key={device}
                data-animate="up"
                data-delay={(index + 1) * 90}
                className="reveal rounded-2xl border border-border bg-surface-soft p-4 text-center shadow-[0_0_0_1px_rgba(34,165,89,0.12),0_10px_22px_rgba(11,31,20,0.07)] transition hover:-translate-y-1 hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_0_2px_rgba(34,165,89,0.32),0_0_24px_rgba(34,165,89,0.16)]"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface text-2xl">
                  {deviceIcons[device] || '♻️'}
                </div>
                <p className="mt-3 font-heading text-sm text-text-primary">{device}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-soft px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <article
            data-animate="left"
            className="reveal overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_0_0_1px_rgba(34,165,89,0.14),0_14px_28px_rgba(11,31,20,0.08)]"
          >
            <img
              src={cableRecyclingImage}
              alt="Cable bundles prepared for compliant recycling"
              loading="lazy"
              className="h-56 w-full border-b border-border object-cover"
            />
            <div className="p-7">
              <h3 className="font-heading text-2xl text-text-primary">Cables Recycling</h3>
              <ul className="mt-5 space-y-3 text-sm text-text-secondary">
                {cableTypes.map(([label, description]) => (
                  <li key={label}>
                    <span className="font-semibold text-primary-hover">{label}: </span>
                    {description}
                  </li>
                ))}
              </ul>
              <a
                href={BUSINESS.WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-hover hover:text-primary"
              >
                Plan Cable Pickup <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          <article
            data-animate="right"
            className="reveal overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_0_0_1px_rgba(34,165,89,0.14),0_14px_28px_rgba(11,31,20,0.08)]"
          >
            <img
              src={pickupServiceImage}
              alt="Door-to-door e-waste pickup service truck and collection workflow"
              loading="lazy"
              className="h-56 w-full border-b border-border object-cover"
            />
            <div className="p-7">
              <h3 className="font-heading text-2xl text-text-primary">Door-to-Door Pickup</h3>
              <ul className="mt-5 space-y-3 text-sm text-text-secondary">
                {pickupTypes.map(([label, description]) => (
                  <li key={label}>
                    <span className="font-semibold text-primary-hover">{label}: </span>
                    {description}
                  </li>
                ))}
              </ul>
              <a
                href={BUSINESS.WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-hover hover:text-primary"
              >
                Schedule Doorstep Pickup <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-surface-soft py-20">
        <img
          src={goGreenImage}
          alt="Go green sustainability campaign background"
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-text-primary/30 via-text-primary/48 to-text-primary/60" />
        <div className="absolute inset-y-0 right-0 w-[68%] bg-gradient-to-l from-text-primary/82 via-text-primary/58 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_52%,rgba(11,31,23,0.42),transparent_46%)]" />

        <div className="relative flex w-full justify-center lg:justify-end">
          <div className="w-full px-4 sm:px-8 lg:w-[min(760px,48vw)] lg:pr-6 xl:pr-10">
            <div data-stagger="95" className="w-full text-center [text-shadow:0_4px_16px_rgba(0,0,0,0.55)] lg:mt-2">
              <Building2
                data-animate="down"
                className="reveal mx-auto h-10 w-10 text-accent-gold-soft drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
              />
              <p data-animate="up" className="reveal mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/95">
                Enterprise Services
              </p>
              <h2 data-animate="up" className="reveal mt-3 font-heading text-3xl text-white sm:text-4xl lg:text-[2.7rem]">
                Corporate & Government Programs
              </h2>
              <p data-animate="up" className="reveal mt-5 text-base leading-relaxed text-white/95 sm:text-lg">
                We support volume pickups, IT asset clearance, and compliance documentation for enterprises, departments,
                institutions, and healthcare facilities.
              </p>

              <div data-stagger="85" className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[0.1em] text-white/95">
                <span data-animate="up" className="reveal">Bulk Pickups</span>
                <span data-animate="up" className="reveal">IT Asset Disposal</span>
                <span data-animate="up" className="reveal">Audit Documentation</span>
              </div>

              <div data-animate="up" className="reveal mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/70 bg-primary px-6 py-3 font-semibold text-white shadow-[0_0_0_1px_rgba(34,165,89,0.3),0_12px_24px_rgba(11,31,20,0.2)] transition hover:-translate-y-0.5"
                >
                  Contact Corporate Team <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${BUSINESS.PHONE_1}`}
                  className="inline-flex items-center rounded-full border border-white/75 bg-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/22"
                >
                  Call {BUSINESS.PHONE_1}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-primary/45 bg-surface-soft px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div data-animate="left" className="reveal">
            <h2 className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl">
              Ready to Clear E-Waste the Right Way?
            </h2>
            <p className="mt-4 text-text-secondary">
              India continues to see high e-waste growth. Responsible collection and compliant processing are essential
              for both environmental safety and data security.
            </p>
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="glow-green mt-8 inline-flex rounded-full border border-primary/70 bg-primary px-8 py-3 text-base font-semibold text-white shadow-[0_0_0_1px_rgba(34,165,89,0.3),0_12px_24px_rgba(11,31,20,0.2)]"
            >
              WhatsApp Us
            </a>
          </div>

          <div
            data-animate="right"
            className="reveal rounded-3xl border border-border bg-surface-soft p-7 text-center shadow-[0_0_0_1px_rgba(34,165,89,0.2),0_14px_28px_rgba(11,31,20,0.1)]"
          >
            <Truck className="mx-auto h-10 w-10 text-primary" />
            <h3 className="mt-4 font-heading text-2xl text-text-primary">Schedule FREE Pickup</h3>
            <p className="mt-2 text-sm text-text-secondary">Doorstep collection slots available across Bengaluru.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={BUSINESS.WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-primary"
              >
                Schedule Now
              </a>
              <a
                href={`tel:${BUSINESS.PHONE_1}`}
                className="rounded-full border border-primary/80 bg-surface px-5 py-2.5 text-sm font-semibold text-text-primary"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
