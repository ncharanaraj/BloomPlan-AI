import type { RecentEvent } from '@/types'

export const recentEvents: RecentEvent[] = [
  {
    id: 'evt-1',
    title: "Ananya & Rohan's Engagement",
    category: 'Engagement',
    date: '2026-09-12',
    guestCount: 150,
    budget: 500000,
    status: 'planning',
    coverGradient: 'from-primary/90 to-rose/80',
  },
  {
    id: 'evt-2',
    title: "Kabir's 30th Birthday",
    category: 'Birthday',
    date: '2026-08-02',
    guestCount: 40,
    budget: 120000,
    status: 'confirmed',
    coverGradient: 'from-amber/80 to-rose/70',
  },
  {
    id: 'evt-3',
    title: 'Meera Baby Shower',
    category: 'Baby Shower',
    date: '2026-07-28',
    guestCount: 25,
    budget: 60000,
    status: 'draft',
    coverGradient: 'from-mint/70 to-primary-light/70',
  },
  {
    id: 'evt-4',
    title: 'Nimbus Tech Offsite',
    category: 'Corporate',
    date: '2026-08-20',
    guestCount: 90,
    budget: 350000,
    status: 'planning',
    coverGradient: 'from-primary-dark/90 to-primary-light/80',
  },
]
