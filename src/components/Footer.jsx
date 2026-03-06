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
    <footer className="relative z-10 border-t border-border bg-[#f0f8f1] px-4 pb-6 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <Recycle className="h-6 w-6 text-accent-green" />
              <p className="font-heading text-lg text-accent-green">BHARATH RECYCLERS</p>
            </div>
            <p className="mt-3 text-sm text-text-secondary">Recycle Today, Protect Tomorrow</p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="rounded-full border border-border bg-surface p-2.5 text-text-secondary transition hover:border-accent-green hover:text-accent-green hover:shadow-[0_0_20px_rgba(74,222,128,0.3)]"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg text-text-primary">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-accent-green">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg text-text-primary">Contact Info</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              <li>Phone: {BUSINESS.PHONE_1}</li>
              <li>Phone: {BUSINESS.PHONE_2}</li>
              <li>Email: {BUSINESS.EMAIL_1}</li>
              <li>Email: {BUSINESS.EMAIL_2}</li>
              <li>Address: {BUSINESS.LOCATION}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg text-text-primary">Business Info</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              <li>Trade Name: {BUSINESS.TRADE_NAME}</li>
              <li>GSTIN: {BUSINESS.GSTIN}</li>
              <li>MSME: {BUSINESS.MSME}</li>
              <li>Est. 2025</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-5 text-center text-xs uppercase tracking-[0.12em] text-text-secondary">
          ©2025 Bharath Recyclers | {BUSINESS.TRADE_NAME}. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
