import {
  Building2,
  Flower2,
  Camera,
  UtensilsCrossed,
  Music2,
  Sparkles,
  Store,
  Heart,
  PartyPopper,
  Briefcase,
  Baby,
  Home,
  type LucideIcon,
} from 'lucide-react'
import type { EventCategory } from '@/types'

const VENDOR_CATEGORY_ICONS: { match: RegExp; icon: LucideIcon }[] = [
  { match: /venue|banquet|hall|hotel|resort|lawn/i, icon: Building2 },
  { match: /d[ée]cor|floral|flower/i, icon: Flower2 },
  { match: /photo|video|shoot|cinemato/i, icon: Camera },
  { match: /cater|food|cuisine|menu/i, icon: UtensilsCrossed },
  { match: /entertain|dj|music|band|anchor/i, icon: Music2 },
  { match: /beauty|salon|groom|makeup|hair|spa/i, icon: Sparkles },
]

/** Best-effort icon match for a vendor category string. Falls back to a
 * generic store icon for categories outside our known set (Gemini can
 * invent category names we haven't seen before). */
export function getVendorCategoryIcon(category: string): LucideIcon {
  return VENDOR_CATEGORY_ICONS.find((c) => c.match.test(category))?.icon ?? Store
}

const EVENT_CATEGORY_ICONS: Record<EventCategory, LucideIcon> = {
  Wedding: Heart,
  Engagement: Heart,
  Birthday: PartyPopper,
  Corporate: Briefcase,
  'Baby Shower': Baby,
  Housewarming: Home,
}

/** Icon representing the event's own category, used as a background motif
 * (e.g. on the invitation card) so it visually matches the occasion. */
export function getEventCategoryIcon(category: EventCategory): LucideIcon {
  return EVENT_CATEGORY_ICONS[category] ?? Sparkles
}
