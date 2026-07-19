import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PetalField } from '@/components/shared/PetalField'

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-20 pb-28">
      <PetalField />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <div
          className="animate-bloom-in inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-sm font-medium text-ink-soft shadow-[var(--shadow-soft)] backdrop-blur"
          style={{ animationDelay: '0.05s' }}
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          One prompt. A full event plan.
        </div>

        <h1
          className="animate-bloom-in mt-7 font-display text-5xl font-medium leading-[1.08] tracking-tight text-ink sm:text-6xl md:text-7xl"
          style={{ animationDelay: '0.15s' }}
        >
          Plan every event
          <br />
          like it{' '}
          <span className="bg-gradient-to-r from-primary via-primary-light to-rose bg-clip-text text-transparent">
            already bloomed
          </span>
        </h1>

        <p
          className="animate-bloom-in mt-6 max-w-xl text-lg leading-relaxed text-muted"
          style={{ animationDelay: '0.25s' }}
        >
          Describe your engagement, wedding, or offsite in one sentence.
          BloomPlan AI drafts the budget, timeline, vendors, and guest list
          before your coffee gets cold.
        </p>

        <div
          className="animate-bloom-in mt-9 flex flex-col items-center gap-3 sm:flex-row"
          style={{ animationDelay: '0.35s' }}
        >
          <Button variant="primary" size="lg" asChild>
            <Link to="/create">
              Plan my event <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/dashboard">See a live example</Link>
          </Button>
        </div>

        <div
          className="animate-bloom-in mt-16 w-full max-w-2xl rounded-3xl border border-border bg-surface/90 p-3 shadow-[var(--shadow-lifted)] backdrop-blur"
          style={{ animationDelay: '0.45s' }}
        >
          <div className="flex items-center gap-3 rounded-2xl bg-bg px-5 py-4 text-left">
            <Sparkles className="h-4 w-4 shrink-0 text-primary" />
            <p className="truncate text-sm text-ink-soft">
              "Plan my engagement for 150 guests in Bangalore with ₹5 lakh
              budget."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
