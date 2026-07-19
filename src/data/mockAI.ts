import type { AIPlan, EventCategory, RecentEvent, BaseVendor, GiftItem } from '@/types'
import { enrichVendor } from '@/lib/vendor-enrich'
import { parseGuestCount, parseBudget, parseCity } from '@/lib/prompt-parser'

function extractGuestCount(prompt: string): number {
  return parseGuestCount(prompt) ?? 150
}

function extractBudget(prompt: string): number {
  return parseBudget(prompt) ?? 500000
}

function extractCity(prompt: string): string {
  return parseCity(prompt) ?? 'Bangalore'
}

function extractCategory(prompt: string, chip: EventCategory | null): EventCategory {
  if (chip) return chip
  const text = prompt.toLowerCase()
  if (text.includes('wedding')) return 'Wedding'
  if (text.includes('engagement')) return 'Engagement'
  if (text.includes('birthday')) return 'Birthday'
  if (text.includes('corporate') || text.includes('offsite') || text.includes('conference')) return 'Corporate'
  if (text.includes('baby shower')) return 'Baby Shower'
  if (text.includes('housewarming')) return 'Housewarming'
  return 'Engagement'
}

const budgetTemplates: Record<string, { label: string; pct: number; color: string }[]> = {
  default: [
    { label: 'Venue', pct: 0.32, color: 'var(--color-primary)' },
    { label: 'Catering', pct: 0.26, color: 'var(--color-rose)' },
    { label: 'Décor & Florals', pct: 0.14, color: 'var(--color-amber)' },
    { label: 'Photography & Video', pct: 0.11, color: 'var(--color-mint)' },
    { label: 'Entertainment', pct: 0.09, color: 'var(--color-primary-light)' },
    { label: 'Invitations & Gifting', pct: 0.05, color: 'var(--color-rose-light)' },
    { label: 'Miscellaneous', pct: 0.03, color: 'var(--color-muted-soft)' },
  ],
}

function buildBudget(total: number) {
  const template = budgetTemplates.default
  return template.map((t, i) => {
    const allocated = Math.round(total * t.pct)
    const spentPct = [0.9, 0.4, 0.55, 0.2, 0.1, 0.7, 0][i] ?? 0.3
    return {
      id: `budget-${i}`,
      label: t.label,
      allocated,
      spent: Math.round(allocated * spentPct),
      color: t.color,
    }
  })
}

function buildTimeline(category: EventCategory) {
  const base = [
    { title: 'Finalize venue & date', offset: '10 weeks before', description: 'Lock the venue, confirm the date, and pay the booking deposit.' },
    { title: 'Send save-the-dates', offset: '8 weeks before', description: 'Share digital invites with close family and collect early RSVPs.' },
    { title: 'Book key vendors', offset: '6 weeks before', description: 'Confirm catering, photography, and décor partners.' },
    { title: 'Finalize guest list & seating', offset: '3 weeks before', description: 'Close RSVPs and plan seating or table arrangements.' },
    { title: 'Confirm run-of-show', offset: '1 week before', description: 'Walk through the full-day timeline with every vendor.' },
    { title: `${category} day`, offset: 'Event day', description: 'Arrive early for setup, brief the coordinator, and enjoy the day.' },
  ]
  return base.map((b, i) => ({
    id: `step-${i}`,
    ...b,
    status: (i === 0 ? 'done' : i === 1 ? 'current' : 'upcoming') as 'done' | 'current' | 'upcoming',
  }))
}

function buildChecklist(category: EventCategory) {
  const items = [
    { label: 'Shortlist and visit 3 venues', category: 'Venue' },
    { label: 'Sign venue contract & pay deposit', category: 'Venue' },
    { label: 'Book catering tasting session', category: 'Catering' },
    { label: 'Finalize menu with dietary options', category: 'Catering' },
    { label: 'Hire photographer & videographer', category: 'Photography' },
    { label: 'Design and send invitations', category: 'Invitations' },
    { label: `Plan ${category.toLowerCase()} décor theme`, category: 'Décor' },
    { label: 'Book entertainment / DJ', category: 'Entertainment' },
    { label: 'Arrange guest transport & stay', category: 'Logistics' },
    { label: 'Confirm final guest count', category: 'Guests' },
  ]
  return items.map((it, i) => ({
    id: `check-${i}`,
    ...it,
    done: i < 2,
  }))
}

function buildGuests(count: number) {
  const names = [
    ['Aarav Mehta', 'Cousin'], ['Diya Kapoor', 'College friend'], ['Vikram Rao', 'Uncle'],
    ['Ishita Sharma', 'Best friend'], ['Aditya Nair', 'Colleague'], ['Priya Iyer', 'Aunt'],
    ['Rohan Verma', 'Neighbor'], ['Sana Khan', 'Cousin'], ['Karthik Reddy', 'Friend'],
    ['Meera Joshi', 'Family friend'],
  ]
  const sample = Math.min(names.length, 10)
  return Array.from({ length: sample }).map((_, i) => ({
    id: `guest-${i}`,
    name: names[i][0],
    relation: names[i][1],
    rsvp: (['confirmed', 'pending', 'confirmed', 'pending', 'declined'] as const)[i % 5],
    plusOne: i % 3 === 0,
  })).concat([{
    id: 'guest-more',
    name: `+ ${Math.max(count - sample, 0)} more guests`,
    relation: 'From your contact list',
    rsvp: 'pending',
    plusOne: false,
  }])
}

const vendorPool: Omit<BaseVendor, 'id'>[] = [
  {
    name: 'The Leela Palace Banquets',
    category: 'Venue',
    rating: 4.8,
    estimatedCost: 220000,
    reason: 'Matches your guest count with indoor-outdoor flexibility and in-house catering.',
    image: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
  },
  {
    name: 'Petal & Pine Décor Studio',
    category: 'Décor & Florals',
    rating: 4.9,
    estimatedCost: 85000,
    reason: 'Their pastel floral style fits the vibe you described, within budget.',
    image: 'linear-gradient(135deg, var(--color-rose), var(--color-amber))',
  },
  {
    name: 'Shutter Tales Photography',
    category: 'Photography',
    rating: 4.7,
    estimatedCost: 65000,
    reason: 'Highly rated for candid coverage at similar-sized events in your city.',
    image: 'linear-gradient(135deg, var(--color-mint), var(--color-primary-light))',
  },
  {
    name: 'Spice Route Caterers',
    category: 'Catering',
    rating: 4.6,
    estimatedCost: 130000,
    reason: 'Offers a customizable multi-cuisine menu that fits your per-plate budget.',
    image: 'linear-gradient(135deg, var(--color-amber), var(--color-rose-light))',
  },
  {
    name: 'DJ Kavya Live',
    category: 'Entertainment',
    rating: 4.5,
    estimatedCost: 40000,
    reason: 'Known for reading the crowd well at similar celebrations.',
    image: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-rose))',
  },
  {
    name: 'Glow & Grace Studio',
    category: 'Beauty & Grooming',
    rating: 4.8,
    estimatedCost: 35000,
    reason: 'A go-to salon for bridal and event makeup with strong reviews for on-time arrivals.',
    image: 'linear-gradient(135deg, var(--color-rose-light), var(--color-primary-light))',
  },
]

function buildGiftRegistry(): GiftItem[] {
  return [
    { id: 'gift-1', name: 'Le Creuset Dutch Oven', price: 18500, reservedBy: 'Priya Iyer' },
    { id: 'gift-2', name: 'Sony Alpha Camera Kit', price: 145000, reservedBy: null },
    { id: 'gift-3', name: 'Fine China Dinner Set', price: 22000, reservedBy: null },
    { id: 'gift-4', name: 'Weekend Getaway Voucher', price: 30000, reservedBy: 'Rohan Verma' },
    { id: 'gift-5', name: 'Smart Home Starter Kit', price: 15500, reservedBy: null },
  ]
}

export function generateMockPlan(prompt: string, chip: EventCategory | null): AIPlan {
  const guestCount = extractGuestCount(prompt)
  const budget = extractBudget(prompt)
  const city = extractCity(prompt)
  const category = extractCategory(prompt, chip)

  return {
    id: `plan-${Date.now()}`,
    summary: {
      title: `${category} in ${city}`,
      category,
      city,
      guestCount,
      budget,
      date: '2026-09-12',
      vibe: 'Warm, modern celebration with pastel florals and golden-hour lighting',
      description: `A ${guestCount}-guest ${category.toLowerCase()} in ${city}, designed around a ₹${(budget / 100000).toFixed(1)} lakh budget with a soft, romantic aesthetic and effortless flow from ceremony to celebration.`,
    },
    budget: buildBudget(budget),
    timeline: buildTimeline(category),
    checklist: buildChecklist(category),
    guests: buildGuests(guestCount),
    invitation: {
      headline: `You're Invited — ${category} Celebration`,
      message: `Join us as we celebrate this special ${category.toLowerCase()} in ${city}. An evening of joy, laughter, and togetherness awaits — we can't wait to share it with you.`,
    },
    vendors: vendorPool.map((v, i) => enrichVendor({ ...v, id: `vendor-${i}` }, city, i)),
    giftRegistry: buildGiftRegistry(),
    createdAt: new Date().toISOString(),
  }
}

/**
 * Reconstructs a full AI plan for one of the dashboard's existing "recent
 * events" cards, so opening one always lands on a fully populated plan
 * instead of a dead end.
 */
export function generatePlanForRecentEvent(event: RecentEvent): AIPlan {
  const syntheticPrompt = `${event.title} for ${event.guestCount} guests in Bangalore with a budget of \u20b9${event.budget}`
  const plan = generateMockPlan(syntheticPrompt, event.category)
  return {
    ...plan,
    id: `plan-${event.id}`,
    summary: {
      ...plan.summary,
      title: event.title,
      category: event.category,
      guestCount: event.guestCount,
      budget: event.budget,
      date: event.date,
    },
  }
}
