import type { AIPlan, RecentEvent } from '@/types'
import { recentEvents as seedEvents } from '@/data/recentEvents'

const KEY = 'bloomplan:created-events'

const GRADIENTS = [
  'from-primary/90 to-rose/80',
  'from-amber/80 to-rose/70',
  'from-mint/70 to-primary-light/70',
  'from-primary-dark/90 to-primary-light/80',
  'from-rose-light/80 to-primary/70',
]

function loadCreated(): RecentEvent[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as RecentEvent[]) : []
  } catch {
    return []
  }
}

function saveCreated(events: RecentEvent[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(events))
  } catch {
    // ignore storage failures (e.g. private browsing, storage full)
  }
}

/** Adds a freshly generated plan to the dashboard's recent events list, most
 * recent first. Called right after a plan is generated in Create Event. */
export function addRecentEventFromPlan(plan: AIPlan) {
  const created = loadCreated().filter((e) => e.id !== plan.id)
  const entry: RecentEvent = {
    id: plan.id,
    title: plan.summary.title,
    category: plan.summary.category,
    date: plan.summary.date,
    guestCount: plan.summary.guestCount,
    budget: plan.summary.budget,
    status: 'planning',
    coverGradient: GRADIENTS[created.length % GRADIENTS.length],
  }
  saveCreated([entry, ...created])
}

/** All events for the dashboard: newly created ones first, then the
 * built-in demo events. */
export function getRecentEvents(): RecentEvent[] {
  return [...loadCreated(), ...seedEvents]
}
