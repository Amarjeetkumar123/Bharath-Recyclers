import { Clock3, Mail, MapPin, PhoneCall } from 'lucide-react'
import contactHeroImage from '../assets/Recycling-old-Electronics-1024x576.png'
import ContactForm from '../components/ContactForm.jsx'
import PageHero from '../components/PageHero.jsx'
import useScrollAnimation from '../hooks/useScrollAnimation.js'
import { BUSINESS } from '../utils/constants.js'

const CONTACT_CARDS = [
  { icon: PhoneCall, label: 'Primary', value: BUSINESS.PHONE_1 },
  { icon: PhoneCall, label: 'Secondary', value: BUSINESS.PHONE_2 },
  { icon: Mail, label: 'Email 1', value: BUSINESS.EMAIL_1 },
  { icon: Mail, label: 'Email 2', value: BUSINESS.EMAIL_2 },
  { icon: MapPin, label: 'Address', value: `${BUSINESS.LOCATION}, India` },
  { icon: Clock3, label: 'Hours', value: 'Monday–Saturday, 9:00 AM – 6:00 PM' },
]

export default function ContactPage() {
  useScrollAnimation()

  return (
    <div className="page-shell">
      <PageHero
        title="CONTACT US"
        subtitle="Get in touch — we are here to help you recycle responsibly."
        backgroundImage={contactHeroImage}
        backgroundAlt="Recycling old electronics contact banner"
      />

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4">
            {CONTACT_CARDS.map((card, index) => (
              <article
                key={card.label}
                data-animate="left"
                data-delay={index * 90}
                className="reveal flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-green/15 text-accent-green">
                  <card.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-text-secondary">{card.label}</p>
                  <p className="font-medium text-text-primary">{card.value}</p>
                </div>
              </article>
            ))}

            <div data-animate="left" data-delay="580" className="reveal rounded-2xl border border-border bg-surface p-5">
              <p className="text-sm leading-relaxed text-text-secondary">
                <span className="text-accent-bright">GSTIN:</span> {BUSINESS.GSTIN}
                <br />
                <span className="text-accent-bright">Trade Name:</span> {BUSINESS.TRADE_NAME}
                <br />
                <span className="text-accent-bright">Proprietor:</span> {BUSINESS.OWNER}
                <br />
                <span className="text-accent-bright">MSME:</span> {BUSINESS.MSME} | Major Activity: {BUSINESS.ACTIVITY}
              </p>
            </div>
          </div>

          <div data-animate="right" className="reveal">
            <ContactForm />
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex rounded-full border border-accent-green px-5 py-2.5 text-sm text-accent-bright"
            >
              Or reach us directly on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div data-animate="up" className="reveal mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 text-green-400">
            <PhoneCall className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-heading text-3xl text-text-primary sm:text-4xl">Chat With Us on WhatsApp</h2>
          <p className="mt-3 text-text-secondary">Quick response within minutes during business hours.</p>
          <a
            href={BUSINESS.WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="glow-green mt-7 inline-flex rounded-full bg-green-500 px-7 py-3 font-semibold text-[#0c1a0f]"
          >
            Open WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
