import { GoogleGenAI } from '@google/genai'
import type { AIPlan, EventCategory } from '@/types'
import { enrichVendor } from '@/lib/vendor-enrich'

const BUDGET_COLORS = [
  'var(--color-primary)',
  'var(--color-rose)',
  'var(--color-amber)',
  'var(--color-mint)',
  'var(--color-primary-light)',
  'var(--color-rose-light)',
  'var(--color-muted-soft)',
]

const VENDOR_GRADIENTS = [
  'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
  'linear-gradient(135deg, var(--color-rose), var(--color-amber))',
  'linear-gradient(135deg, var(--color-mint), var(--color-primary-light))',
  'linear-gradient(135deg, var(--color-amber), var(--color-rose-light))',
  'linear-gradient(135deg, var(--color-primary-dark), var(--color-rose))',
]

const CATEGORIES: EventCategory[] = [
  'Wedding',
  'Birthday',
  'Corporate',
  'Baby Shower',
  'Housewarming',
  'Engagement',
]

/** True once a Gemini API key has been supplied via env. */
export function isGeminiConfigured(): boolean {
  return Boolean(import.meta.env.VITE_GEMINI_API_KEY)
}

// The shape we ask Gemini to return. Deliberately excludes ids, colors, and
// gradients — those are filled in locally in `toAIPlan` so the visuals stay
// consistent with the rest of the app no matter what content comes back.
interface GeminiPlanContent {
  summary: {
    title: string
    category: EventCategory
    city: string
    guestCount: number
    budget: number
    date: string
    vibe: string
    description: string
  }
  budgetCategories: { label: string; allocated: number; spent: number }[]
  timeline: {
    title: string
    description: string
    offset: string
    status: 'done' | 'current' | 'upcoming'
  }[]
  checklist: { label: string; category: string; done: boolean }[]
  guests: {
    name: string
    relation: string
    rsvp: 'confirmed' | 'pending' | 'declined'
    plusOne: boolean
  }[]
  invitation: { headline: string; message: string }
  vendors: {
    name: string
    category: string
    rating: number
    estimatedCost: number
    reason: string
  }[]
  giftRegistry: { name: string; price: number; reservedBy: string | null }[]
}

const responseSchema = {
  type: 'object',
  properties: {
    summary: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        category: { type: 'string', enum: CATEGORIES },
        city: { type: 'string' },
        guestCount: { type: 'integer' },
        budget: { type: 'integer' },
        date: { type: 'string', description: 'ISO date, e.g. 2026-09-12' },
        vibe: { type: 'string' },
        description: { type: 'string' },
      },
      required: ['title', 'category', 'city', 'guestCount', 'budget', 'date', 'vibe', 'description'],
    },
    budgetCategories: {
      type: 'array',
      minItems: 5,
      maxItems: 8,
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          allocated: { type: 'integer' },
          spent: { type: 'integer' },
        },
        required: ['label', 'allocated', 'spent'],
      },
    },
    timeline: {
      type: 'array',
      minItems: 5,
      maxItems: 7,
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          description: { type: 'string' },
          offset: { type: 'string', description: 'e.g. "8 weeks before", "Event day"' },
          status: { type: 'string', enum: ['done', 'current', 'upcoming'] },
        },
        required: ['title', 'description', 'offset', 'status'],
      },
    },
    checklist: {
      type: 'array',
      minItems: 8,
      maxItems: 12,
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          category: { type: 'string' },
          done: { type: 'boolean' },
        },
        required: ['label', 'category', 'done'],
      },
    },
    guests: {
      type: 'array',
      minItems: 8,
      maxItems: 12,
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          relation: { type: 'string' },
          rsvp: { type: 'string', enum: ['confirmed', 'pending', 'declined'] },
          plusOne: { type: 'boolean' },
        },
        required: ['name', 'relation', 'rsvp', 'plusOne'],
      },
    },
    invitation: {
      type: 'object',
      properties: {
        headline: { type: 'string' },
        message: { type: 'string' },
      },
      required: ['headline', 'message'],
    },
    vendors: {
      type: 'array',
      minItems: 4,
      maxItems: 6,
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          category: { type: 'string' },
          rating: { type: 'number' },
          estimatedCost: { type: 'integer' },
          reason: { type: 'string' },
        },
        required: ['name', 'category', 'rating', 'estimatedCost', 'reason'],
      },
    },
    giftRegistry: {
      type: 'array',
      minItems: 4,
      maxItems: 6,
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          price: { type: 'integer' },
          reservedBy: { type: ['string', 'null'] },
        },
        required: ['name', 'price', 'reservedBy'],
      },
    },
  },
  required: [
    'summary',
    'budgetCategories',
    'timeline',
    'checklist',
    'guests',
    'invitation',
    'vendors',
    'giftRegistry',
  ],
}

function buildPrompt(userPrompt: string, chip: EventCategory | null) {
  const today = new Date().toISOString().slice(0, 10)
  return [
    'You are the planning engine behind BloomPlan AI, an event-planning product.',
    `Today's date is ${today}.`,
    `A user typed this request: "${userPrompt}"`,
    chip ? `They also selected the event type chip: "${chip}". Use this as the category.` : '',
    '',
    'Produce a complete, realistic event plan as JSON matching the provided schema.',
    'Guidelines:',
    '- Pick names for guests, vendors, and any local details that fit the city and culture mentioned in the request.',
    '- The event date should be a plausible near-future date (roughly 6–12 weeks from today), unless the prompt implies otherwise.',
    '- Budget figures are in the currency implied by the prompt (assume INR/₹ if none is stated) and the category allocations should sum close to the total budget.',
    '- Keep guest and vendor lists concise (8-12 guests, 4-6 vendors) — these represent a sample, not the full invite list.',
    '- Include a beauty/grooming vendor (e.g. a salon or makeup artist) among the vendors when relevant to the occasion — weddings, engagements, and milestone birthdays usually warrant one; a corporate offsite usually doesn\'t.',
    '- Timeline steps should run chronologically from furthest out to the event day, with exactly one "current" step and the rest split between "done" (earlier steps) and "upcoming".',
    '- Write the invitation message and vibe/description in a warm, natural tone — no placeholder text like "Lorem ipsum" or brackets.',
  ]
    .filter(Boolean)
    .join('\n')
}

function toAIPlan(content: GeminiPlanContent): AIPlan {
  return {
    id: `plan-${Date.now()}`,
    summary: content.summary,
    budget: content.budgetCategories.map((b, i) => ({
      id: `budget-${i}`,
      label: b.label,
      allocated: b.allocated,
      spent: b.spent,
      color: BUDGET_COLORS[i % BUDGET_COLORS.length],
    })),
    timeline: content.timeline.map((t, i) => ({ id: `step-${i}`, ...t })),
    checklist: content.checklist.map((c, i) => ({ id: `check-${i}`, ...c })),
    guests: content.guests.map((g, i) => ({ id: `guest-${i}`, ...g })),
    invitation: content.invitation,
    vendors: content.vendors.map((v, i) =>
      enrichVendor(
        { id: `vendor-${i}`, ...v, image: VENDOR_GRADIENTS[i % VENDOR_GRADIENTS.length] },
        content.summary.city,
        i
      )
    ),
    giftRegistry: content.giftRegistry.map((g, i) => ({ id: `gift-${i}`, ...g })),
    createdAt: new Date().toISOString(),
  }
}

/**
 * Generates a full AI plan via the real Gemini API. Throws if no API key is
 * configured, the request fails, or the response can't be parsed — callers
 * should catch this and fall back to `generateMockPlan`.
 */
export async function generatePlanWithGemini(
  prompt: string,
  chip: EventCategory | null
): Promise<AIPlan> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('Gemini API key is not configured (VITE_GEMINI_API_KEY)')
  }

  const ai = new GoogleGenAI({ apiKey })
  const model = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.5-flash'

  const response = await ai.models.generateContent({
    model,
    contents: buildPrompt(prompt, chip),
    config: {
      responseMimeType: 'application/json',
      responseSchema,
    },
  })

  const text = response.text
  if (!text) {
    throw new Error('Gemini returned an empty response')
  }

  let parsed: GeminiPlanContent
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('Gemini returned malformed JSON')
  }

  if (!parsed.summary || !Array.isArray(parsed.budgetCategories)) {
    throw new Error('Gemini response did not match the expected plan shape')
  }

  return toAIPlan(parsed)
}
