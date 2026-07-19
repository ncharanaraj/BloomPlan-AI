import { Link } from 'react-router-dom'
import { Calendar, Users, Wallet, ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { RecentEvent } from '@/types'

const statusVariant = {
  draft: 'outline',
  planning: 'primary',
  confirmed: 'mint',
} as const

const statusLabel = {
  draft: 'Draft',
  planning: 'Planning',
  confirmed: 'Confirmed',
} as const

function formatBudget(amount: number) {
  if (amount >= 100000) return `\u20b9${(amount / 100000).toFixed(1)}L`
  return `\u20b9${(amount / 1000).toFixed(0)}K`
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function EventCard({ event }: { event: RecentEvent }) {
  return (
    <Link
      to={`/plan/${event.id}`}
      className="focus-ring group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
    >
      <div
        className={`relative h-28 bg-gradient-to-br ${event.coverGradient} p-4`}
      >
        <div className="petal-shape absolute -right-6 -top-8 h-24 w-24 bg-white/15 blur-xl" />
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="border-white/40 bg-white/15 text-white backdrop-blur">
            {event.category}
          </Badge>
          <ArrowUpRight className="h-4 w-4 -translate-x-1 translate-y-1 text-white/80 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-medium leading-snug text-ink">
            {event.title}
          </h3>
          <Badge variant={statusVariant[event.status]}>
            {statusLabel[event.status]}
          </Badge>
        </div>

        <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-muted-soft" />
            {formatDate(event.date)}
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-muted-soft" />
            {event.guestCount} guests
          </div>
          <div className="flex items-center gap-2">
            <Wallet className="h-3.5 w-3.5 text-muted-soft" />
            {formatBudget(event.budget)} budget
          </div>
        </div>
      </div>
    </Link>
  )
}
