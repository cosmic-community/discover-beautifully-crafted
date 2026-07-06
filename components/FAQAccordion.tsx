'use client'

import { useState } from 'react'
import { FAQ } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FAQAccordionProps {
  faqs: FAQ[]
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  if (!faqs || faqs.length === 0) {
    return <p className="text-center text-muted py-16">No FAQs available.</p>
  }

  return (
    <div className="max-w-3xl mx-auto divide-y divide-blush border-y border-blush">
      {faqs.map((faq) => {
        const question = getMetafieldValue(faq.metadata?.question) || faq.title
        const answer = getMetafieldValue(faq.metadata?.answer)
        const isOpen = openId === faq.id

        return (
          <div key={faq.id}>
            <button
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full flex items-center justify-between text-left py-5 gap-4"
              aria-expanded={isOpen}
            >
              <span className="font-medium text-ink">{question}</span>
              <span
                className={`text-gold text-xl transition-transform duration-200 flex-shrink-0 ${
                  isOpen ? 'rotate-45' : ''
                }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="pb-5 text-muted leading-relaxed">{answer}</div>
            )}
          </div>
        )
      })}
    </div>
  )
}