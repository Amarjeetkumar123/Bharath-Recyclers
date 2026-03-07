import { Menu, Recycle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BUSINESS, NAV_LINKS } from '../utils/constants.js'

const INFO_TEXT =
  'All-In-One Solutions For E-Waste Management | MSME Certified | GST: 29AEFPV4155C1ZD | Bengaluru, Karnataka'

export default function Navbar({ onOpenEnquiry }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', onScroll)
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium uppercase tracking-[0.15em] transition ${
      isActive ? 'text-primary-hover after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-primary after:shadow-[0_0_12px_rgba(34,165,89,0.8)]' : 'text-text-primary hover:text-primary-hover'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      <div className="marquee hidden border-b border-primary/45 bg-text-primary py-2 text-xs tracking-[0.12em] text-white lg:block">
        <div className="marquee-track">
          <span>{INFO_TEXT}</span>
          <span>{INFO_TEXT}</span>
          <span>{INFO_TEXT}</span>
          <span>{INFO_TEXT}</span>
        </div>
      </div>

      <div
        className={`border-b transition ${
          scrolled
            ? 'border-primary/65 bg-background/98 shadow-[0_8px_22px_rgba(0,0,0,0.14)] backdrop-blur-[20px]'
            : 'border-border/90 bg-background/95'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="group" onClick={() => setIsMenuOpen(false)}>
            <div className="flex items-start gap-2">
              <Recycle className="mt-0.5 h-6 w-6 text-primary" />
              <div>
                <p className="font-heading text-sm text-primary sm:text-base">BHARATH RECYCLERS</p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-text-secondary sm:text-[11px]">
                  {BUSINESS.TRADE_NAME}
                </p>
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.path} to={link.path} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:border-primary hover:bg-primary/5"
            >
              Enquiry
            </button>
            <a
              href={BUSINESS.WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="btn-primary group relative px-5 py-2.5 text-sm glow-green"
            >
              <span className="absolute inset-0 rounded-xl border border-primary/60 opacity-0 transition group-hover:opacity-100 group-hover:animate-ping" />
              <span className="relative">Get Quote</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="rounded-lg border border-border bg-surface p-2 text-text-primary transition hover:border-primary lg:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 top-0 z-[90] h-screen bg-background/98 px-8 pt-28 transition duration-500 lg:hidden ${
          isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
        <nav className="flex flex-col items-center gap-7">
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-heading text-2xl tracking-[0.15em] transition ${
                  isActive ? 'text-primary' : 'text-text-primary hover:text-primary-hover'
                }`
              }
              onClick={() => setIsMenuOpen(false)}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              {link.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={onOpenEnquiry}
            className="mt-2 inline-flex items-center justify-center rounded-xl border border-border px-6 py-3 font-semibold text-text-primary transition-colors hover:border-primary hover:bg-primary/5"
          >
            Enquiry
          </button>
          <a
            href={BUSINESS.WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="btn-primary px-6 py-3"
          >
            Get Quote
          </a>
        </nav>
      </div>
    </header>
  )
}
