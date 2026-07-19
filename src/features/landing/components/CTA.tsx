import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PetalField } from '@/components/shared/PetalField'

export function CTA() {
  return (
    <section className="px-6 pb-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] border border-border bg-ink px-8 py-20 text-center shadow-[var(--shadow-lifted)] sm:px-16">
        <PetalField variant="subtle" />
        <div className="relative">
          <h2 className="font-display text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Your next event is one sentence away
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-white/70">
            Tell BloomPlan AI who, where, and how many. Get a budget,
            timeline, guest list, and vendor shortlist before you finish
            reading this sentence twice.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="primary" size="lg" asChild>
              <Link to="/create">
                Plan my event <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/30"
              asChild
            >
              <Link to="/dashboard">Go to dashboard</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
