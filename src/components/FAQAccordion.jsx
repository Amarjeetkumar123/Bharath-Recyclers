import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <article
            key={item.question}
            className="overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-heading text-lg text-text-primary">{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-accent-green transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <div
              className="overflow-hidden transition-all duration-300"
              style={{ maxHeight: isOpen ? '180px' : '0px' }}
            >
              <p className="px-5 pb-5 text-sm leading-relaxed text-text-secondary">{item.answer}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
