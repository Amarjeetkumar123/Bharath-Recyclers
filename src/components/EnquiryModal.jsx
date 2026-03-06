import { X } from 'lucide-react'
import { useEffect } from 'react'
import ContactForm from './ContactForm.jsx'

export default function EnquiryModal({ open, onClose }) {
  useEffect(() => {
    if (!open) {
      return undefined
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 px-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-primary-dark p-2"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full border border-border p-2 text-text-primary transition hover:border-accent-green"
          aria-label="Close enquiry modal"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="p-2 pt-10 md:p-4 md:pt-10">
          <ContactForm compact onSuccess={onClose} />
        </div>
      </div>
    </div>
  )
}
