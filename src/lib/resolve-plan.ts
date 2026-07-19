import type { AIPlan } from '@/types'
import { loadPlan } from '@/lib/plan-store'
import { generatePlanForRecentEvent } from '@/data/mockAI'
import { recentEvents } from '@/data/recentEvents'

export function resolvePlan(planId: string | undefined): AIPlan | null {
  if (!planId) return null

  // A previously generated plan (from the Create Event flow), looked up by
  // its own id — so each plan's link keeps resolving to itself even after
  // other plans have been generated since.
  const stored = loadPlan(planId)
  if (stored) return stored

  // Plan for one of the dashboard's pre-existing demo events.
  const eventId = planId.replace(/^plan-/, '')
  const event = recentEvents.find((e) => e.id === eventId)
  if (event) return generatePlanForRecentEvent(event)

  return null
}
