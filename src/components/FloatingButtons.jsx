import { MessageCircleMore, PhoneCall } from 'lucide-react'
import { BUSINESS } from '../utils/constants.js'

export default function FloatingButtons() {
  return (
    <>
      <div className="group fixed bottom-5 left-5 z-[110]">
        <a
          href={BUSINESS.WHATSAPP}
          target="_blank"
          rel="noreferrer"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-105"
          aria-label="Chat with us on WhatsApp"
        >
          <span className="pulse-ring" />
          <span className="pulse-ring" />
          <MessageCircleMore className="relative z-10 h-6 w-6" />
        </a>
        <span className="pointer-events-none absolute -top-10 left-0 rounded-md bg-surface px-3 py-1 text-xs text-text-primary opacity-0 transition group-hover:opacity-100">
          Chat with us!
        </span>
      </div>

      <div className="fixed bottom-5 right-5 z-[110]">
        <a
          href={`tel:${BUSINESS.PHONE_1}`}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-[#0c1a0f] shadow-lg transition hover:scale-105"
          aria-label="Call us now"
        >
          <span className="pulse-ring" />
          <PhoneCall className="relative z-10 h-6 w-6" />
        </a>
      </div>
    </>
  )
}
