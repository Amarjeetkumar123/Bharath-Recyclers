import emailjs from '@emailjs/browser'
import { AlertCircle, CheckCircle2, LoaderCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { BUSINESS } from '../utils/constants.js'
import { buildEnquiryEmailHtml, buildEnquiryEmailText } from '../utils/emailTemplate.js'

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

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function ContactForm({ compact = false, onSuccess }) {
  const [fields, setFields] = useState(defaultFields)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [submitMessage, setSubmitMessage] = useState('')
  const timeoutRef = useRef(null)

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
    },
    [],
  )

  const updateField = (event) => {
    const { name, value } = event.target
    setFields((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    setSubmitMessage('')
    setStatus('idle')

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

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus('error')
      setSubmitMessage(
        'Email service is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY.',
      )
      return
    }

    setStatus('sending')

    const submittedAt = new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date())

    const payload = {
      firstName: fields.firstName.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      subject: fields.subject,
      message: fields.message.trim(),
      submittedAt,
    }

    const htmlContent = buildEnquiryEmailHtml({
      brandName: BUSINESS.COMPANY_NAME,
      tradeName: BUSINESS.TRADE_NAME,
      firstName: payload.firstName,
      email: payload.email,
      phone: payload.phone,
      subject: payload.subject,
      message: payload.message,
      submittedAt: payload.submittedAt,
      whatsappLink: BUSINESS.WHATSAPP,
    })

    const textContent = buildEnquiryEmailText({
      brandName: BUSINESS.COMPANY_NAME,
      firstName: payload.firstName,
      email: payload.email,
      phone: payload.phone,
      subject: payload.subject,
      message: payload.message,
      submittedAt: payload.submittedAt,
    })

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: BUSINESS.EMAIL_2,
          reply_to: payload.email,
          subject_line: `New Enquiry | ${BUSINESS.COMPANY_NAME} | ${payload.subject}`,
          html_content: htmlContent,
          text_content: textContent,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        },
      )

      setStatus('success')
      setSubmitMessage('Message sent successfully. We will get back to you shortly.')
      setFields(defaultFields)
      timeoutRef.current = window.setTimeout(() => {
        setStatus('idle')
        onSuccess?.()
      }, 2200)
    } catch (error) {
      setStatus('error')
      setSubmitMessage('Unable to send message right now. Please try again or contact us on WhatsApp.')
      console.error('EmailJS send failed:', error)
    }
  }

  const inputClass = 'ui-input bg-background/70'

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
          disabled={status === 'sending'}
          className="btn-primary btn-shimmer glow-green w-full disabled:cursor-not-allowed disabled:opacity-75"
        >
          {status === 'sending' ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Sending...
            </span>
          ) : (
            'Send Message'
          )}
        </button>

        <p className="text-xs text-text-secondary">
          Enquiries are delivered to{' '}
          <span className="font-semibold text-text-primary">{BUSINESS.EMAIL_2}</span>. For immediate help, WhatsApp us
          at{' '}
          <a
            href={BUSINESS.WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            {BUSINESS.PHONE_1}
          </a>
          .
        </p>
      </form>

      {status === 'success' && (
        <div className="flex items-center gap-2 rounded-xl border border-primary/50 bg-primary/10 px-4 py-3 text-sm text-primary-hover">
          <CheckCircle2 className="h-4 w-4" />
          {submitMessage}
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-xl border border-red-400/50 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4" />
          {submitMessage}
        </div>
      )}
    </div>
  )
}
