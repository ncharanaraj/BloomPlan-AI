import {
  Wand2,
  PieChart,
  ListChecks,
  Users,
  Mail,
  Gift,
} from 'lucide-react'

const features = [
  {
    icon: Wand2,
    title: 'One prompt, full plan',
    description:
      'Describe the occasion in a sentence. BloomPlan AI fills in the budget, vendors, and schedule you would otherwise spend weekends building.',
    accent: 'from-primary/15 to-primary-light/10 text-primary',
  },
  {
    icon: PieChart,
    title: 'Budgets that hold',
    description:
      'Every category is split from your total with realistic local pricing, and tracks planned spend against what you have actually paid.',
    accent: 'from-rose/15 to-rose-light/10 text-[#C8365F]',
  },
  {
    icon: ListChecks,
    title: 'A timeline you can trust',
    description:
      'A week-by-week countdown and checklist keep venue, catering, and décor moving in the right order, right up to the event day.',
    accent: 'from-amber/20 to-amber/5 text-[#9A6300]',
  },
  {
    icon: Users,
    title: 'Guest list, sorted',
    description:
      'Track RSVPs and plus-ones from a starting list, and add or remove guests as invitations go out.',
    accent: 'from-mint/20 to-mint/5 text-[#0F7A5C]',
  },
  {
    icon: Mail,
    title: 'Invitations, ready to send',
    description:
      'A draft invitation matched to your event\u2019s tone, ready to copy or share the moment your plan is generated.',
    accent: 'from-primary-light/20 to-primary/5 text-primary',
  },
  {
    icon: Gift,
    title: 'A gift registry, built in',
    description:
      'Add wishlist items and let guests mark what they\u2019ve reserved, so nothing is duplicated.',
    accent: 'from-rose-light/25 to-rose/5 text-[#C8365F]',
  },
]

export function Features() {
  return (
    <section id="features" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted">
            Everything, drafted at once
          </span>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Eight things a planner does.
            <br /> One prompt does them all.
          </h2>
          <p className="mt-4 text-lg text-muted">
            BloomPlan AI turns a single description into a working plan you can
            actually use, not a template you have to fill in yourself.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="animate-bloom-in group rounded-3xl border border-border bg-surface p-7 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.accent}`}
                >
                  <Icon className="h-5.5 w-5.5" strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-display text-lg font-medium text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
