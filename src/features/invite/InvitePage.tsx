import { Link, useParams } from 'react-router-dom'
import { CalendarDays, MapPin, MailOpen, Sparkles } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { PetalField } from '@/components/shared/PetalField'
import { EmptyState } from '@/components/shared/EmptyState'
import { Button } from '@/components/ui/button'
import { getEventCategoryIcon } from '@/lib/category-icons'
import { resolvePlan } from '@/lib/resolve-plan'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function InvitePage() {
  const { planId } = useParams<{ planId: string }>()
  const plan = resolvePlan(planId)

  if (!plan) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-bg px-4 py-10">
        <Link to="/" className="focus-ring rounded-lg">
          <Logo />
        </Link>
        <EmptyState
          icon={<Sparkles className="h-7 w-7" />}
          title="Invitation not found"
          description="This link may have expired, or the invitation was created in a different browser."
          action={
            <Button variant="primary" asChild>
              <Link to="/">Go to BloomPlan AI</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const { summary, invitation } = plan
  const CategoryIcon = getEventCategoryIcon(summary.category)

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg px-4 py-14">
      <PetalField />

      <div className="relative w-full max-w-lg">
        <div className="animate-bloom-in mb-8 flex justify-center">
          <Link to="/" className="focus-ring rounded-lg">
            <Logo />
          </Link>
        </div>

        <div
          className="animate-bloom-in relative overflow-hidden rounded-[2rem] border border-border bg-surface px-8 py-12 text-center shadow-[var(--shadow-lifted)] sm:px-12"
          style={{ animationDelay: '0.05s' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/[0.04]" />
          <CategoryIcon
            className="absolute -top-8 -right-10 h-44 w-44 rotate-12 text-primary/[0.08]"
            strokeWidth={1}
            aria-hidden="true"
          />
          <CategoryIcon
            className="absolute -bottom-10 -left-8 h-36 w-36 -rotate-12 text-primary/[0.06]"
            strokeWidth={1}
            aria-hidden="true"
          />

          <div className="relative">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-bg text-primary shadow-[var(--shadow-soft)]">
              <MailOpen className="h-5 w-5" />
            </span>

            <p className="mt-5 text-xs font-medium tracking-[0.25em] text-primary uppercase">
              You're invited
            </p>

            <h1 className="mt-4 font-display text-3xl font-medium text-ink italic sm:text-4xl">
              {invitation.headline}
            </h1>

            <div className="mx-auto my-6 h-px w-14 bg-border" aria-hidden="true" />

            <p className="mx-auto max-w-md text-base leading-relaxed text-muted">
              {invitation.message}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-primary" />
                {formatDate(summary.date)}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {summary.city}
              </span>
            </div>
          </div>
        </div>

        <p className="animate-bloom-in mt-8 text-center text-xs text-muted-soft" style={{ animationDelay: '0.1s' }}>
          Planned with{' '}
          <Link to="/" className="font-medium text-primary hover:underline">
            BloomPlan AI
          </Link>
        </p>
      </div>
    </div>
  )
}
