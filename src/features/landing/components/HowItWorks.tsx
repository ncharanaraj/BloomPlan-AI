import { MessageSquarePlus, Sparkles, SlidersHorizontal, Share2 } from 'lucide-react'

const steps = [
  {
    icon: MessageSquarePlus,
    title: 'Describe the event',
    description:
      'One sentence: occasion, guest count, city, and budget. No forms, no fields to hunt for.',
  },
  {
    icon: Sparkles,
    title: 'AI drafts the plan',
    description:
      'Budget split by category, a week-by-week timeline, checklist, guest list, and vendor shortlist — generated together.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Review and adjust',
    description:
      'Add or remove guests, tick off tasks, mark gifts as reserved. Everything stays editable, nothing is locked in.',
  },
  {
    icon: Share2,
    title: 'Share and execute',
    description:
      'Copy or share the invitation, hand vendor picks to your team, and work the checklist down to zero.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted">
            How it works
          </span>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            From sentence to plan in four steps
          </h2>
          <p className="mt-4 text-lg text-muted">
            No dashboards to configure first. Describe it, get a plan, adjust
            what you need.
          </p>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute top-7 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden="true"
          />
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className="animate-bloom-in relative flex flex-col items-center text-center lg:items-start lg:text-left"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface text-primary shadow-[var(--shadow-soft)] ring-1 ring-border">
                  <Icon className="h-5.5 w-5.5" strokeWidth={2} />
                  <span className="absolute -top-2 -right-2 flex h-5.5 w-5.5 items-center justify-center rounded-full bg-ink font-mono text-[10px] font-semibold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
