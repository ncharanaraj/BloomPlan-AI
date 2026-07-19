import type { BaseVendor, VendorRecommendation, VendorReview } from '@/types'

const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  Bangalore: { lat: 12.9716, lng: 77.5946 },
  Bengaluru: { lat: 12.9716, lng: 77.5946 },
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Delhi: { lat: 28.7041, lng: 77.1025 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
  Pune: { lat: 18.5204, lng: 73.8567 },
  Kolkata: { lat: 22.5726, lng: 88.3639 },
  Jaipur: { lat: 26.9124, lng: 75.7873 },
  Goa: { lat: 15.2993, lng: 74.124 },
  Ahmedabad: { lat: 23.0225, lng: 72.5714 },
  Udaipur: { lat: 24.5854, lng: 73.7125 },
}

const AREA_NAMES = [
  'Indiranagar', 'Koramangala', 'HSR Layout', 'Whitefield', 'MG Road',
  'Jubilee Hills', 'Banjara Hills', 'Bandra West', 'Andheri East',
  'Civil Lines', 'Salt Lake', 'C-Scheme', 'Panjim', 'Vastrapur', 'Hiran Magri',
]

const REVIEW_AUTHORS = [
  'Aarav M.', 'Diya K.', 'Vikram R.', 'Ishita S.', 'Rohan V.',
  'Sana K.', 'Priya I.', 'Karthik R.', 'Meera J.', 'Aditya N.',
]

const REVIEW_SNIPPETS = [
  'Punctual, professional, and easy to communicate with throughout.',
  'Delivered exactly what was promised — would book again.',
  'A few hiccups on the day, but they resolved things quickly.',
  'Great value for the price, quality exceeded expectations.',
  'Very responsive before the event, slightly less so after.',
  'Made the whole process stress-free from start to finish.',
]

/** Deterministic pseudo-random float in [0, 1) from an integer seed, so the
 * same vendor always gets the same enriched details across renders. */
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

function generatePhone(seed: number) {
  const digits = Array.from({ length: 10 }, (_, i) => Math.floor(seededRandom(seed * 7 + i) * 10))
  digits[0] = 6 + Math.floor(seededRandom(seed) * 4) // valid Indian mobile prefix (6-9)
  return `+91 ${digits.slice(0, 5).join('')} ${digits.slice(5).join('')}`
}

function buildReviews(seed: number, rating: number): VendorReview[] {
  const count = 2 + Math.floor(seededRandom(seed) * 2) // 2-3 reviews
  return Array.from({ length: count }).map((_, i) => {
    const author = REVIEW_AUTHORS[Math.floor(seededRandom(seed + i * 3) * REVIEW_AUTHORS.length)]
    const comment = REVIEW_SNIPPETS[Math.floor(seededRandom(seed + i * 5) * REVIEW_SNIPPETS.length)]
    const reviewRating = Math.max(3, Math.min(5, Math.round(rating + (seededRandom(seed + i) - 0.5))))
    const daysAgo = 4 + Math.floor(seededRandom(seed + i * 11) * 80)
    return {
      id: `review-${seed}-${i}`,
      author,
      rating: reviewRating,
      comment,
      date: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
    }
  })
}

/** Fills in the full vendor profile — contact info, map location, photos,
 * performance stats, and reviews — from a vendor's basic AI-generated info.
 * Deterministic per vendor name + city, so re-renders stay stable. */
export function enrichVendor(vendor: BaseVendor, city: string, index: number): VendorRecommendation {
  const seed = index * 101 + vendor.name.length * 7 + city.length
  const coords = CITY_COORDS[city] ?? CITY_COORDS.Bangalore
  const jitter = (offset: number) => (seededRandom(seed + offset) - 0.5) * 0.06
  const area = AREA_NAMES[Math.floor(seededRandom(seed) * AREA_NAMES.length)]

  const eventsCompleted = 40 + Math.floor(seededRandom(seed + 1) * 260)
  const yearsActive = 2 + Math.floor(seededRandom(seed + 2) * 10)
  const onTimeRate = Math.round(84 + seededRandom(seed + 3) * 15)
  const repeatClientRate = Math.round(30 + seededRandom(seed + 4) * 45)
  const reviewCount = 18 + Math.floor(seededRandom(seed + 5) * 180)

  const availability: VendorRecommendation['availability'] =
    seededRandom(seed + 6) > 0.8 ? 'limited' : 'available'

  return {
    ...vendor,
    address: `${area}, ${city}`,
    phone: generatePhone(seed),
    website: `www.${vendor.name.toLowerCase().replace(/[^a-z0-9]+/g, '')}.example.com`,
    lat: coords.lat + jitter(7),
    lng: coords.lng + jitter(13),
    reviewCount,
    responseTime:
      seededRandom(seed + 7) > 0.5 ? 'Usually responds within 2 hours' : 'Usually responds within a day',
    eventsCompleted,
    yearsActive,
    onTimeRate,
    repeatClientRate,
    verified: vendor.rating >= 4.6,
    tags: [vendor.category, city, `${yearsActive}+ yrs experience`],
    availability,
    reviews: buildReviews(seed, vendor.rating),
  }
}
