import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Is BloomPlan AI connected to real vendors and prices?',
    answer:
      'Not yet — this preview uses realistic, city-aware mock data so you can see exactly how a generated plan looks and behaves. Real vendor and pricing integrations are the next step.',
  },
  {
    question: 'Can I edit the plan after it\u2019s generated?',
    answer:
      'Yes. Guests can be added or removed, checklist items ticked off, and gift items marked reserved directly on the plan page — nothing is locked once it\u2019s generated.',
  },
  {
    question: 'What kinds of events does it support?',
    answer:
      'Birthdays, weddings and engagements, corporate offsites, baby showers, and housewarmings are built in as quick-start categories, but you can describe any occasion in your own words.',
  },
  {
    question: 'How does it estimate my budget?',
    answer:
      'It splits your total budget across the categories that occasion typically needs — venue, catering, décor, and so on — using proportions suited to the event type and guest count.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      'This is a product preview, so every feature you see here — including unlimited plans — is free to try. Pricing will be introduced alongside real vendor integrations.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted">
            FAQ
          </span>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Questions, answered
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={faq.question}
                className="animate-bloom-in overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-soft)]"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="focus-ring flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left"
                >
                  <span className="font-display text-base font-medium text-ink">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4.5 w-4.5 shrink-0 text-muted-soft transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
