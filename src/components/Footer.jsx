import { Facebook, Instagram, Linkedin, Recycle, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BUSINESS, NAV_LINKS } from '../utils/constants.js'

const SOCIALS = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-background px-4 pb-6 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div data-stagger="90" className="grid gap-10 lg:grid-cols-[1fr_1fr_1.45fr_1fr]">
          <div data-animate="up" className="reveal">
            <div className="flex items-center gap-2">
              <Recycle className="h-6 w-6 text-primary" />
              <p className="font-heading text-lg text-primary">BHARATH RECYCLERS</p>
            </div>
            <p className="mt-3 text-sm text-text-secondary">Recycle Today, Protect Tomorrow</p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="rounded-full border border-border bg-surface p-2.5 text-text-secondary transition hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(34,165,89,0.3)]"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div data-animate="up" className="reveal">
            <h3 className="font-heading text-lg text-text-primary">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-animate="up" className="reveal">
            <h3 className="font-heading text-lg text-text-primary">Contact Info</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              <li>WhatsApp: {BUSINESS.WHATSAPP_PHONE}</li>
              <li>Enquiry: {BUSINESS.ENQUIRY_PHONE}</li>
              <li>Email: {BUSINESS.EMAIL}</li>
              <li>Address: {BUSINESS.LOCATION}</li>
            </ul>
          </div>

          <div data-animate="up" className="reveal">
            <h3 className="font-heading text-lg text-text-primary">Business Info</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              <li>Trade Name: {BUSINESS.TRADE_NAME}</li>
              <li>GSTIN: {BUSINESS.GSTIN}</li>
              <li>MSME: {BUSINESS.MSME}</li>
              <li>Est. 2025</li>
              <li>
                <a
                  href={BUSINESS.CERTIFICATE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-primary-hover hover:text-primary"
                >
                  {BUSINESS.CERTIFICATE_LABEL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div data-animate="down" className="reveal mt-10 border-t border-border pt-5 text-center text-xs uppercase tracking-[0.12em] text-text-secondary">
          ©2026 Bharath Recyclers | {BUSINESS.TRADE_NAME}. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
