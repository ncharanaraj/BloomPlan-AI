export type EventCategory =
  | 'Wedding'
  | 'Birthday'
  | 'Corporate'
  | 'Baby Shower'
  | 'Housewarming'
  | 'Engagement'

export interface EventSummary {
  title: string
  category: EventCategory
  city: string
  guestCount: number
  budget: number
  date: string
  vibe: string
  description: string
}

export interface BudgetCategory {
  id: string
  label: string
  allocated: number
  spent: number
  color: string
}

export interface TimelineStep {
  id: string
  title: string
  description: string
  offset: string
  status: 'done' | 'current' | 'upcoming'
}

export interface ChecklistItem {
  id: string
  label: string
  category: string
  done: boolean
}

export interface Guest {
  id: string
  name: string
  relation: string
  rsvp: 'confirmed' | 'pending' | 'declined'
  plusOne: boolean
}

export interface VendorReview {
  id: string
  author: string
  rating: number
  comment: string
  date: string
}

export interface VendorRecommendation {
  id: string
  name: string
  category: string
  rating: number
  estimatedCost: number
  reason: string
  image: string
  address: string
  phone: string
  website: string
  lat: number
  lng: number
  reviewCount: number
  responseTime: string
  eventsCompleted: number
  yearsActive: number
  onTimeRate: number
  repeatClientRate: number
  verified: boolean
  tags: string[]
  availability: 'available' | 'limited' | 'booked'
  reviews: VendorReview[]
}

/** The subset of vendor fields a plan generator (mock or Gemini) actually
 * produces. Everything else — contact details, map location, performance
 * stats, reviews — is filled in deterministically by `enrichVendor`. */
export type BaseVendor = Pick<
  VendorRecommendation,
  'id' | 'name' | 'category' | 'rating' | 'estimatedCost' | 'reason' | 'image'
>

export interface GiftItem {
  id: string
  name: string
  price: number
  reservedBy: string | null
  link?: string
}

export interface AIPlan {
  id: string
  summary: EventSummary
  budget: BudgetCategory[]
  timeline: TimelineStep[]
  checklist: ChecklistItem[]
  guests: Guest[]
  invitation: {
    headline: string
    message: string
  }
  vendors: VendorRecommendation[]
  giftRegistry: GiftItem[]
  createdAt: string
}

export interface RecentEvent {
  id: string
  title: string
  category: EventCategory
  date: string
  guestCount: number
  budget: number
  status: 'draft' | 'planning' | 'confirmed'
  coverGradient: string
}
