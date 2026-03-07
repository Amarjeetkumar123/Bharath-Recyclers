import { Flag, ShieldCheck, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import aboutHeroImage from '../assets/About_page_Lenovo-1024x683.webp'
import aboutStoryImage from '../assets/e-waste-3.webp'
import CounterStat from '../components/CounterStat.jsx'
import PageHero from '../components/PageHero.jsx'
import useScrollAnimation from '../hooks/useScrollAnimation.js'
import { BUSINESS } from '../utils/constants.js'

const STORY_PARAGRAPHS = [
  `${BUSINESS.COMPANY_NAME}, operating as ${BUSINESS.TRADE_NAME}, is focused on responsible electronic waste recycling for households, offices and institutions across Bengaluru. We help people dispose of end-of-life electronics safely, transparently and in compliance with environmental norms.`,
  'As technology evolves rapidly, device replacement cycles have shortened, and e-waste volumes are rising every year. Many of these devices contain toxic substances such as lead, cadmium and mercury, which can seriously impact soil, air and water when dumped irresponsibly.',
  'Our solution is simple and practical: free doorstep pickup, segregation by category, secure data destruction workflows and routing to authorized downstream recyclers. This ensures reusable materials are recovered and reintroduced into the circular economy while hazardous elements are processed safely.',
  'Beyond operations, we prioritize awareness. Through on-ground engagement and educational messaging, we encourage citizens and organizations to adopt ethical disposal practices and a zero-landfill mindset for electronics.',
  `By choosing ${BUSINESS.COMPANY_NAME}, you are contributing to a sustainable future where e-waste is treated as a resource, not a burden.`,
]

const CREDENTIALS = [
  ['Legal Name', BUSINESS.OWNER, '🏢'],
  ['Trade Name', BUSINESS.TRADE_NAME, '📋'],
  ['GSTIN', BUSINESS.GSTIN, '🔢'],
  ['GST Registration', BUSINESS.GST_DATE, '📅'],
  ['Enterprise Type', BUSINESS.MSME, '🏭'],
  ['Major Activity', BUSINESS.ACTIVITY, '💼'],
  ['Location', BUSINESS.LOCATION, '📍'],
  ['Constitution', 'Proprietorship', '✅'],
]

export default function AboutPage() {
  useScrollAnimation()

  return (
    <div className="page-shell">
      <PageHero
        title="ABOUT US"
        subtitle="Learn who we are, what drives us, and why we are Bengaluru's trusted e-waste partner."
        backgroundImage={aboutHeroImage}
        backgroundAlt="About Bharath Recyclers banner"
      />

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <p data-animate="down" className="reveal text-sm tracking-[0.2em] text-primary">
              OUR STORY
            </p>
            <h2 data-animate="up" className="reveal mt-4 font-heading text-3xl text-text-primary sm:text-4xl">
              Dedicated to a Cleaner, Greener India
            </h2>

            <div className="mt-8 space-y-5 leading-relaxed text-text-secondary">
              {STORY_PARAGRAPHS.map((paragraph, index) => (
                <p key={paragraph} data-animate="up" data-delay={index * 150} className="reveal">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div data-animate="right" className="reveal sticky top-28">
            <img
              src={aboutStoryImage}
              alt="E-waste sorting and material recovery"
              loading="lazy"
              className="w-full rounded-3xl border border-border object-cover shadow-[0_0_30px_rgba(34,165,89,0.16)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <article data-animate="left" className="reveal rounded-3xl border border-border bg-surface-soft p-7">
            <Flag className="h-10 w-10 text-primary" />
            <h3 className="mt-5 border-l-4 border-primary pl-4 font-heading text-3xl text-text-primary">Mission</h3>
            <p className="mt-4 leading-relaxed text-text-secondary">
              At Bharath Recyclers, we are committed to a sustainable future through responsible e-waste disposal. Our
              mission is to reduce environmental impact by ensuring discarded electronics are handled safely and
              eco-consciously. Through free pickup, we make responsible disposal easy for individuals and businesses,
              preventing toxic materials from polluting landfills.
            </p>
          </article>

          <article data-animate="right" className="reveal rounded-3xl border border-border bg-surface-soft p-7">
            <Target className="h-10 w-10 text-accent-gold" />
            <h3 className="mt-5 border-l-4 border-accent-gold pl-4 font-heading text-3xl text-text-primary">Vision</h3>
            <p className="mt-4 leading-relaxed text-text-secondary">
              Our vision is to lead sustainable e-waste management and accelerate a circular economy where electronics
              are reused, recycled and repurposed efficiently. By working with authorized recyclers and promoting ethical
              disposal, we aim to make eco-conscious choices accessible to everyone.
            </p>
          </article>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Our Credentials</h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map(([label, value, icon], index) => (
              <article
                key={label}
                data-animate="up"
                data-delay={index * 90}
                className="reveal rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-1"
              >
                <p className="text-2xl" aria-hidden="true">
                  {icon}
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.14em] text-text-secondary">{label}</p>
                <p className="mt-2 font-semibold text-primary">{value}</p>
              </article>
            ))}
          </div>

          <div
            data-animate="up"
            className="reveal mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-surface-soft px-5 py-4"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <p className="text-sm font-semibold text-text-primary">{BUSINESS.CERTIFICATE_LABEL}</p>
            </div>
            <a
              href={BUSINESS.CERTIFICATE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-primary/70 bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Open PDF
            </a>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-animate="down" className="reveal text-center">
            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Impact at a Glance</h2>
          </div>

          <div data-stagger="100" className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div data-animate="up" className="reveal">
              <CounterStat target={500} suffix="Devices" label="Devices Recycled" />
            </div>
            <div data-animate="up" className="reveal">
              <CounterStat target={50} suffix="Clients" label="Clients Served" />
            </div>
            <div data-animate="up" className="reveal">
              <CounterStat target={4} suffix="Categories" label="Service Categories" />
            </div>
            <div data-animate="up" className="reveal">
              <CounterStat target={1} suffix="Mission" label="Zero E-Waste Landfill" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-background via-surface to-background px-4 py-20 sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-3xl text-text-primary sm:text-4xl">Call to Action</h2>
          <p className="mt-5 leading-relaxed text-text-secondary">
            India ranks as the fifth-largest producer of electronic waste globally, generating about 2 million tons each
            year. How is India managing this growing challenge? We have the answer.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Get in Touch with Us
            </Link>
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-primary px-6 py-3 font-semibold text-primary-hover transition-colors hover:bg-primary/10"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
