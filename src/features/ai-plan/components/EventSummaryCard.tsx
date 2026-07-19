import { CalendarDays, MapPin, Users, Wallet, Sparkles } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PetalField } from '@/components/shared/PetalField'
import type { EventSummary } from '@/types'

function formatCurrency(amount: number) {
  return `\u20b9${amount.toLocaleString('en-IN')}`
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const stats = (summary: EventSummary) => [
  { icon: CalendarDays, label: 'Date', value: formatDate(summary.date) },
  { icon: MapPin, label: 'City', value: summary.city },
  { icon: Users, label: 'Guests', value: `${summary.guestCount} people` },
  { icon: Wallet, label: 'Budget', value: formatCurrency(summary.budget) },
]

export function EventSummaryCard({ summary }: { summary: EventSummary }) {
  return (
    <Card className="relative overflow-hidden">
      <PetalField variant="subtle" className="opacity-40" />
      <CardContent className="relative p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="primary">
            <Sparkles className="h-3 w-3" />
            AI-generated plan
          </Badge>
          <Badge variant="outline">{summary.category}</Badge>
        </div>

        <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          {summary.title}
        </h1>
        <p className="mt-3 max-w-2xl text-muted leading-relaxed">
          {summary.description}
        </p>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats(summary).map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-border-soft bg-bg px-4 py-3.5"
              >
                <Icon className="h-4 w-4 text-primary" />
                <p className="mt-2 text-xs text-muted">{stat.label}</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                  {stat.value}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary/8 to-rose/8 px-4 py-2.5 text-sm text-ink-soft">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" />
          Vibe: <span className="font-medium text-ink">{summary.vibe}</span>
        </div>
      </CardContent>
    </Card>
  )
}
