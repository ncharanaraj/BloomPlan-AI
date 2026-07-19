import type { AIPlan } from '@/types'

const PREFIX = 'bloomplan:plan:'

/**
 * Mock persistence layer. Since there is no backend, each generated plan is
 * kept in localStorage under its own id — so every plan's URL
 * (/plan/:planId) keeps working on its own, independent of whichever plan
 * was generated most recently, and survives closing the tab (unlike
 * sessionStorage). This is what makes the invitation card's "copy link"
 * button actually resolve to the right plan later.
 *
 * Note: this only persists within the same browser — there's no backend, so
 * a copied link won't resolve on someone else's device. See the README for
 * why, and what a real deployment would need instead.
 */
export function savePlan(plan: AIPlan) {
  try {
    localStorage.setItem(PREFIX + plan.id, JSON.stringify(plan))
  } catch {
    // ignore storage failures (e.g. private browsing, storage full)
  }
}

export function loadPlan(planId: string): AIPlan | null {
  try {
    const raw = localStorage.getItem(PREFIX + planId)
    return raw ? (JSON.parse(raw) as AIPlan) : null
  } catch {
    return null
  }
}
