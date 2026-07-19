import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { AppShell } from '@/components/shared/AppShell'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/shared/EmptyState'
import { EventSummaryCard } from '@/features/ai-plan/components/EventSummaryCard'
import { BudgetBreakdownCard } from '@/features/ai-plan/components/BudgetBreakdownCard'
import { TimelineCard } from '@/features/ai-plan/components/TimelineCard'
import { ChecklistCard } from '@/features/ai-plan/components/ChecklistCard'
import { GuestListCard } from '@/features/ai-plan/components/GuestListCard'
import { InvitationCard } from '@/features/ai-plan/components/InvitationCard'
import { VendorRecommendationsCard } from '@/features/ai-plan/components/VendorRecommendationsCard'
import { GiftRegistryCard } from '@/features/ai-plan/components/GiftRegistryCard'
import { resolvePlan } from '@/lib/resolve-plan'

export function AIPlanPage() {
  const { planId } = useParams<{ planId: string }>()
  const plan = useMemo(() => resolvePlan(planId), [planId])

  if (!plan) {
    return (
      <AppShell>
        <EmptyState
          icon={<Sparkles className="h-7 w-7" />}
          title="No plan found"
          description="This plan may have expired or the link is incorrect. Start a new one with a fresh prompt."
          action={
            <Button variant="primary" asChild>
              <Link to="/create">Create an event</Link>
            </Button>
          }
        />
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-12">
          <EventSummaryCard summary={plan.summary} />
        </div>

        <div className="lg:col-span-7">
          <BudgetBreakdownCard categories={plan.budget} />
        </div>
        <div className="lg:col-span-5">
          <TimelineCard steps={plan.timeline} />
        </div>

        <div className="lg:col-span-5">
          <ChecklistCard items={plan.checklist} />
        </div>
        <div className="lg:col-span-7">
          <VendorRecommendationsCard vendors={plan.vendors} />
        </div>

        <div className="lg:col-span-7">
          <GuestListCard guests={plan.guests} />
        </div>
        <div className="lg:col-span-5">
          <InvitationCard invitation={plan.invitation} summary={plan.summary} planId={planId!} />
        </div>

        <div className="lg:col-span-12">
          <GiftRegistryCard items={plan.giftRegistry} />
        </div>
      </div>
    </AppShell>
  )
}
