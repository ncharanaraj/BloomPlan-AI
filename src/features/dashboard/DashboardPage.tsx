import { Link } from 'react-router-dom'
import { Plus, Sparkles, CalendarHeart } from 'lucide-react'
import { AppShell } from '@/components/shared/AppShell'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/shared/EmptyState'
import { EventCard } from '@/features/dashboard/components/EventCard'
import { getRecentEvents } from '@/lib/recent-events-store'

export function DashboardPage() {
  const recentEvents = getRecentEvents()
  const hasEvents = recentEvents.length > 0

  return (
    <AppShell>
      <div className="animate-bloom-in flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Welcome back</p>
          <h1 className="mt-1 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Your events
          </h1>
        </div>
        <Button variant="primary" size="lg" asChild>
          <Link to="/create">
            <Plus className="h-4 w-4" />
            Create event
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="animate-bloom-in flex flex-col justify-between rounded-3xl border border-dashed border-primary/25 bg-gradient-to-br from-primary/[0.06] to-rose/[0.04] p-6">
          <div>
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-surface text-primary shadow-[var(--shadow-soft)]">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-medium text-ink">
              Plan a new event
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              One sentence in, a full plan out — budget, timeline, guests, and
              vendors included.
            </p>
          </div>
          <Button variant="outline" className="mt-6 w-fit" asChild>
            <Link to="/create">Start with a prompt</Link>
          </Button>
        </div>

        {recentEvents.map((event, i) => (
          <div
            key={event.id}
            className="animate-bloom-in"
            style={{ animationDelay: `${(i + 1) * 0.05}s` }}
          >
            <EventCard event={event} />
          </div>
        ))}
      </div>

      {!hasEvents && (
        <div className="mt-8">
          <EmptyState
            icon={<CalendarHeart className="h-7 w-7" />}
            title="No events yet"
            description="Describe your first occasion in one sentence and BloomPlan AI will draft the rest — budget, timeline, vendors, and guest list."
            action={
              <Button variant="primary" asChild>
                <Link to="/create">
                  <Plus className="h-4 w-4" />
                  Create your first event
                </Link>
              </Button>
            }
          />
        </div>
      )}
    </AppShell>
  )
}
