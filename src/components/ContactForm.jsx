import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { BUSINESS } from '../utils/constants.js'

const SUBJECT_OPTIONS = [
  'General Enquiry',
  'Schedule Pickup',
  'Corporate Services',
  'Data Destruction',
  'Other',
]

const defaultFields = {
  firstName: '',
  email: '',
  phone: '',
  subject: SUBJECT_OPTIONS[0],
  message: '',
}

export default function ContactForm({ compact = false, onSuccess }) {
  const [fields, setFields] = useState(defaultFields)
  const [errors, setErrors] = useState({})
  const [showToast, setShowToast] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setFields((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!fields.firstName.trim()) {
      nextErrors.firstName = 'First Name is required.'
    }

    if (!fields.email.trim()) {
      nextErrors.email = 'Email Address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      nextErrors.email = 'Please enter a valid email.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setShowToast(true)
    setFields(defaultFields)
    setTimeout(() => {
      setShowToast(false)
      onSuccess?.()
    }, 2200)
  }

  const inputClass =
    'w-full rounded-xl border bg-primary-dark/70 px-4 py-3 text-sm text-text-primary outline-none transition focus:border-accent-green'

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleSubmit}
        className={`space-y-4 rounded-3xl border border-border bg-surface p-5 ${compact ? 'md:p-6' : 'md:p-8'}`}
      >
        <h3 className="font-heading text-2xl text-text-primary">Send Us a Message</h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="mb-1 block text-sm text-text-secondary">
              First Name*
            </label>
            <input
              id="firstName"
              name="firstName"
              value={fields.firstName}
              onChange={updateField}
              className={`${inputClass} ${errors.firstName ? 'border-red-500' : 'border-border'}`}
              placeholder="Your first name"
            />
            {errors.firstName && <p className="mt-1 text-xs text-red-400">{errors.firstName}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm text-text-secondary">
              Email Address*
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={fields.email}
              onChange={updateField}
              className={`${inputClass} ${errors.email ? 'border-red-500' : 'border-border'}`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1 block text-sm text-text-secondary">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              value={fields.phone}
              onChange={updateField}
              className={`${inputClass} border-border`}
              placeholder="Optional"
            />
          </div>

          <div>
            <label htmlFor="subject" className="mb-1 block text-sm text-text-secondary">
              Subject
            </label>
            <select
              id="subject"
              name="subject"
              value={fields.subject}
              onChange={updateField}
              className={`${inputClass} border-border`}
            >
              {SUBJECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm text-text-secondary">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={fields.message}
            onChange={updateField}
            className={`${inputClass} border-border`}
            placeholder="Tell us what you need..."
          />
        </div>

        <button
          type="submit"
          className="btn-shimmer glow-green w-full rounded-xl bg-accent-green px-5 py-3 font-semibold text-[#0c1a0f] transition hover:-translate-y-0.5"
        >
          Send Message
        </button>

        <p className="text-xs text-text-secondary">
          Form submission is UI only. For immediate help, WhatsApp us at{' '}
          <a
            href={BUSINESS.WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="text-accent-green hover:underline"
          >
            {BUSINESS.PHONE_1}
          </a>
          .
        </p>
      </form>

      {showToast && (
        <div className="flex items-center gap-2 rounded-xl border border-accent-green/50 bg-accent-green/10 px-4 py-3 text-sm text-accent-bright">
          <CheckCircle2 className="h-4 w-4" />
          Message sent successfully. We will get back to you shortly.
        </div>
      )}
    </div>
  )
}
