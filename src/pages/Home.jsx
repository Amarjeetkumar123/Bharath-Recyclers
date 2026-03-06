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
import corporateImage from '../assets/commercial-garbage-bin-1024x683.jpg'
import cableRecyclingImage from '../assets/searvice-page-Cables-Recycling.webp'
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
import PlaceholderArt from '../components/PlaceholderArt.jsx'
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
    <div className="page-shell bg-[#e5efe6] text-[#10251a]">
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
            className="reveal is-visible mb-5 rounded-full border border-[#9fbeaa] bg-primary-dark px-4 py-2 text-xs tracking-[0.2em] text-[#0a1710] shadow-[0_10px_28px_rgba(0,0,0,0.38)] sm:text-sm"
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
              accentClassName="text-[#58ea98]"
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
              className="glow-green rounded-full bg-accent-green px-6 py-3 font-semibold text-[#0c1a0f] shadow-[0_8px_26px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Schedule Pickup
            </a>
            <a
              href="#about-intro"
              className="rounded-full border border-[#9fbeaa] bg-primary-dark px-6 py-3 font-semibold text-[#0a1710] shadow-[0_8px_26px_rgba(0,0,0,0.35)] transition hover:bg-surface-2"
            >
              Learn More <span aria-hidden="true">↓</span>
            </a>
          </div>

          <a href="#about-intro" className="mt-14 inline-flex animate-bounce text-white" aria-label="Scroll">
            <ArrowDown />
          </a>
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-y border-accent-green/35 bg-[#0f2218]/95 py-3 text-white">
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

      <section id="about-intro" className="border-t border-[#c6dac9] bg-[#e7f2e8] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div data-animate="left" className="reveal">
            <p className="text-sm tracking-[0.18em] text-accent-green">WHO WE ARE</p>
            <h2 className="mt-4 font-heading text-3xl leading-tight text-text-primary sm:text-4xl">
              BHARATH RECYCLERS — Recycle Today, Protect Tomorrow
            </h2>
            <h3 className="mt-4 text-xl text-accent-bright">Responsible E-Waste Management for a Greener Future</h3>
            <p className="mt-6 leading-relaxed text-text-secondary">
              At Bharath Recyclers ({BUSINESS.TRADE_NAME}), we are dedicated to addressing the growing challenge of
              electronic waste with safe, efficient and environmentally responsible solutions. As a GST-registered,
              MSME-certified enterprise based in Bengaluru, we believe every discarded electronic device can be
              repurposed or recycled.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              According to ASSOCHAM, India&apos;s e-waste CAGR is 30%. With changing consumer behavior and rapid economic
              growth, India generates over 2 million tonnes of e-waste annually, and we are committed to being part of
              the solution.
            </p>
            <Link to="/about" className="mt-7 inline-flex items-center gap-2 text-accent-green hover:text-accent-bright">
              Read More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div data-animate="right" className="reveal">
            <PlaceholderArt
              label="Certified E-Waste Segregation & Material Recovery"
              image={aboutIntroImage}
              alt="E-waste segregation and recycling operations"
              className="min-h-[360px]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-t border-[#c6dac9] bg-[#f4f9f4] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">We Handle All Categories</h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {HANDLE_CATEGORIES.map((item, index) => (
              <article
                key={item.title}
                data-animate="down"
                data-delay={index * 120}
                className="reveal rounded-2xl border border-[#9fbeaa] bg-[#edf5ee] p-6 shadow-[0_0_0_1px_rgba(35,177,96,0.14),0_12px_28px_rgba(11,31,20,0.08)] transition hover:-translate-y-1 hover:border-accent-green hover:shadow-[0_0_0_2px_rgba(35,177,96,0.32),0_0_30px_rgba(74,222,128,0.18)]"
              >
                <div className="border-l-4 border-accent-green pl-4">
                  <img src={item.icon} alt={item.iconAlt} className="h-12 w-12 object-contain" loading="lazy" />
                  <h3 className="mt-3 font-heading text-2xl text-text-primary">{item.title}</h3>
                  <p className="mt-2 text-text-secondary">{item.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#c6dac9] bg-[#e3eee4] px-4 py-20 sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-7xl">
          <RotatingBanner />
        </div>
      </section>

      <section className="border-t border-[#c6dac9] bg-[#f4f9f4] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div data-animate="left" className="reveal">
            <h2 className="font-heading text-3xl leading-tight text-accent-bright sm:text-4xl">
              Broken Devices? Don&apos;t Dump &apos;Em – Recycle for a Greener Future!
            </h2>
            <p className="mt-5 leading-relaxed text-text-secondary">
              E-waste in landfills releases toxic substances into soil and water. Responsible recycling protects public
              health, conserves resources and prevents long-term environmental damage.
            </p>
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex rounded-full border border-accent-green/70 bg-accent-green px-6 py-3 font-semibold text-[#0c1a0f] shadow-[0_0_0_1px_rgba(35,177,96,0.3),0_12px_24px_rgba(11,31,20,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_0_0_2px_rgba(35,177,96,0.42),0_0_26px_rgba(35,177,96,0.25)]"
            >
              WhatsApp Us
            </a>
          </div>

          <div data-animate="right" className="reveal">
            <PlaceholderArt
              label="Responsible Recycling Cycle"
              image={awarenessImage}
              alt="Robot and recycling concept illustration"
              className="min-h-[320px]"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-[#c6dac9] bg-[#e7f2e8] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Our Services</h2>
            <p className="mt-3 text-text-secondary">Comprehensive e-waste and IT asset services tailored for all clients.</p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {SERVICES.map((service, index) => (
              <article
                key={service.title}
                data-animate="up"
                data-delay={index * 120}
                className="reveal rounded-2xl border border-[#9fbeaa] bg-[#f7fbf7] p-6 shadow-[0_0_0_1px_rgba(35,177,96,0.12),0_12px_26px_rgba(11,31,20,0.08)] transition hover:-translate-y-2 hover:border-accent-green hover:shadow-[0_0_0_2px_rgba(35,177,96,0.3),0_0_28px_rgba(35,177,96,0.17)]"
              >
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="h-40 w-full rounded-xl border border-[#9fbeaa] object-cover"
                />
                <div className="mt-5 flex items-center gap-3">
                  <service.icon className="h-8 w-8 text-accent-green" />
                  <h3 className="font-heading text-xl text-text-primary">{service.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">{service.description}</p>
                <a
                  href={BUSINESS.WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm text-accent-green hover:text-accent-bright"
                >
                  WhatsApp Us <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#c6dac9] bg-[#f4f9f4] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">What Can You Recycle With Us?</h2>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {DEVICE_LIST.map((device, index) => (
              <div
                key={device}
                data-animate="up"
                data-delay={(index + 1) * 100}
                className="reveal rounded-2xl border border-[#9fbeaa] bg-[#edf5ee] p-4 text-center shadow-[0_0_0_1px_rgba(35,177,96,0.12),0_10px_22px_rgba(11,31,20,0.07)] transition hover:border-accent-green hover:bg-accent-green/10 hover:shadow-[0_0_0_2px_rgba(35,177,96,0.32),0_0_24px_rgba(35,177,96,0.16)]"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#9fbeaa] bg-[#f7fbf7] text-2xl">
                  {deviceIcons[device] || '♻️'}
                </div>
                <p className="mt-3 font-heading text-sm text-text-primary">{device}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#c6dac9] bg-[#e7f2e8] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div
            data-animate="left"
            className="reveal rounded-3xl border border-[#9fbeaa] bg-[#f7fbf7] p-7 shadow-[0_0_0_1px_rgba(35,177,96,0.14),0_14px_28px_rgba(11,31,20,0.08)]"
          >
            <img
              src={cableRecyclingImage}
              alt="Cable bundles prepared for compliant recycling"
              loading="lazy"
              className="h-52 w-full rounded-2xl border border-[#9fbeaa] object-cover"
            />
            <h3 className="mt-6 font-heading text-2xl text-text-primary">Cables Recycling</h3>
            <ul className="mt-5 space-y-3 text-sm text-text-secondary">
              {cableTypes.map(([label, description]) => (
                <li key={label}>
                  <span className="font-semibold text-accent-bright">{label}: </span>
                  {description}
                </li>
              ))}
            </ul>
          </div>

          <div
            data-animate="right"
            className="reveal rounded-3xl border border-[#9fbeaa] bg-[#f7fbf7] p-7 shadow-[0_0_0_1px_rgba(35,177,96,0.14),0_14px_28px_rgba(11,31,20,0.08)]"
          >
            <img
              src={pickupServiceImage}
              alt="Door-to-door e-waste pickup service truck and collection workflow"
              loading="lazy"
              className="h-52 w-full rounded-2xl border border-[#9fbeaa] object-cover"
            />
            <h3 className="mt-6 font-heading text-2xl text-text-primary">Door-to-Door Pickup</h3>
            <ul className="mt-5 space-y-3 text-sm text-text-secondary">
              {pickupTypes.map(([label, description]) => (
                <li key={label}>
                  <span className="font-semibold text-accent-bright">{label}: </span>
                  {description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-[#c6dac9] bg-gradient-to-r from-[#eef6ef] to-[#dce9de] px-4 py-20 sm:px-6 lg:px-8">
        <img
          src={corporateImage}
          alt="Corporate e-waste collection bins and office waste management"
          className="absolute inset-0 h-full w-full object-cover opacity-38"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#0f2218]/44" />
        <div data-animate="up" className="reveal relative mx-auto max-w-5xl text-center">
          <Building2 className="mx-auto h-10 w-10 text-[#f4d887]" />
          <h2 className="mt-4 font-heading text-3xl text-white sm:text-4xl">CORPORATE AND GOVERNMENT OFFICES</h2>
          <p className="mt-5 leading-relaxed text-white/90">
            From small businesses to large corporations, government offices and healthcare centers, IT equipment
            disposition is complex and high-risk. Our one-stop IT asset disposition and recovery service ensures strict
            data security and compliance with environmental regulations.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-accent-green/70 bg-accent-green px-6 py-3 font-semibold text-[#0c1a0f] shadow-[0_0_0_1px_rgba(35,177,96,0.3),0_12px_24px_rgba(11,31,20,0.2)]"
          >
            Contact Us Today <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="border-t border-[#c6dac9] bg-[#f4f9f4] px-4 py-20 sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">How can we help you today?</h2>
          <p className="mt-5 text-text-secondary">
            India ranks among the world&apos;s largest e-waste generators with over 2 million tonnes yearly and growing at
            roughly 30% CAGR. Responsible collection and processing are no longer optional, they are urgent.
          </p>
          <a
            href={BUSINESS.WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="glow-green mt-8 inline-flex rounded-full border border-accent-green/70 bg-accent-green px-8 py-3 text-base font-semibold text-[#0c1a0f] shadow-[0_0_0_1px_rgba(35,177,96,0.3),0_12px_24px_rgba(11,31,20,0.2)]"
          >
            WhatsApp Us
          </a>
        </div>
      </section>

      <section className="border-t border-accent-green/45 bg-[#d7e8da] px-4 py-20 sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-6xl text-center">
          <Truck className="mx-auto h-10 w-10 text-accent-green" />
          <h2 className="mt-4 font-heading text-3xl leading-tight text-text-primary sm:text-4xl">
            Don&apos;t Trash It, Recycle It! Turn Your Old Electronics into a Greener Future
          </h2>
          <p className="mt-4 text-text-secondary">Schedule your FREE doorstep pickup today.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#9fbeaa] bg-primary-dark px-6 py-3 font-semibold text-accent-green shadow-[0_0_0_1px_rgba(35,177,96,0.24),0_10px_24px_rgba(11,31,20,0.16)]"
            >
              Schedule Pickup
            </a>
            <a
              href={`tel:${BUSINESS.PHONE_1}`}
              className="rounded-full border border-accent-green/80 bg-[#edf5ee] px-6 py-3 font-semibold text-text-primary shadow-[0_0_0_1px_rgba(35,177,96,0.2),0_10px_24px_rgba(11,31,20,0.12)]"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
