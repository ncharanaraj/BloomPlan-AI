const CITIES = [
  'Bangalore', 'Bengaluru', 'Mumbai', 'Delhi', 'New Delhi', 'Hyderabad',
  'Chennai', 'Pune', 'Kolkata', 'Jaipur', 'Goa', 'Ahmedabad', 'Udaipur',
  'Kochi', 'Cochin', 'Mysore', 'Mysuru', 'Coimbatore', 'Indore', 'Nagpur',
  'Lucknow', 'Bhopal', 'Chandigarh', 'Surat', 'Vadodara', 'Nashik',
  'Visakhapatnam', 'Bhubaneswar', 'Guwahati', 'Dehradun', 'Shimla', 'Manali',
  'Noida', 'Gurgaon', 'Gurugram', 'Thiruvananthapuram', 'Mangalore',
  'Varanasi', 'Amritsar', 'Ranchi', 'Patna', 'Raipur', 'Jodhpur', 'Agra',
  'Alibaug', 'Pondicherry', 'Puducherry', 'Mussoorie', 'Ooty', 'Munnar',
]

const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
]

const WEEKDAYS = [
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
]

// Capitalized words that follow "in"/"at" but aren't place names — used to
// suppress false positives in the generic location fallback below (e.g.
// "in December", "in Style").
const NON_LOCATION_WORDS = new Set([
  ...MONTHS,
  ...WEEKDAYS,
  'style', 'theme', 'mood', 'the', 'a', 'an', 'my', 'our', 'this', 'that',
  'front', 'case', 'total', 'town',
])

function extractNumber(regex: RegExp, text: string): number | null {
  const match = text.match(regex)
  if (!match) return null
  return parseInt(match[1].replace(/,/g, ''), 10)
}

/** Returns the guest count mentioned in the prompt, or null if none found. */
export function parseGuestCount(prompt: string): number | null {
  return extractNumber(/(\d[\d,]*)\s*(guests?|people|pax|persons?|friends?|attendees?|folks)/i, prompt)
}

/** Returns the budget (in rupees) mentioned in the prompt, or null if none found. */
export function parseBudget(prompt: string): number | null {
  const lakhMatch = prompt.match(/\u20b9?\s*(\d+(\.\d+)?)\s*lakh/i)
  if (lakhMatch) return Math.round(parseFloat(lakhMatch[1]) * 100000)

  const crMatch = prompt.match(/\u20b9?\s*(\d+(\.\d+)?)\s*(cr|crore)/i)
  if (crMatch) return Math.round(parseFloat(crMatch[1]) * 10000000)

  const currencyFlat = extractNumber(/\u20b9\s*(\d[\d,]*)/, prompt)
  if (currencyFlat) return currencyFlat

  // "50000 budget", "budget of 50,000", "50000 rs", "50000 INR"
  const wordedFlat =
    extractNumber(/(\d[\d,]{2,})\s*(rs\.?|inr|rupees)\b/i, prompt) ??
    extractNumber(/budget\s*(?:of|is|:)?\s*\u20b9?\s*(\d[\d,]{2,})/i, prompt) ??
    extractNumber(/(\d[\d,]{2,})\s*budget/i, prompt)
  return wordedFlat
}

/**
 * Returns the city/location mentioned in the prompt. Checks a known list of
 * common cities first (case-insensitive, works even if not capitalized),
 * then falls back to matching a capitalized phrase following "in"/"at"/
 * "near" (e.g. "in Kochi", "at Alibaug", "near Ooty") so locations outside
 * the known list still work as long as they're capitalized. Returns null if
 * neither finds anything.
 *
 * This is necessarily best-effort — there's no ground-truth gazetteer here
 * — so an uncapitalized, unlisted city (e.g. "in kochi" typed lowercase)
 * won't be recognized. Add it to the known list above if it comes up often.
 */
export function parseCity(prompt: string): string | null {
  const known = CITIES.find((c) => prompt.toLowerCase().includes(c.toLowerCase()))
  if (known) return known

  const match = prompt.match(/\b(?:in|at|near)\s+([A-Z][a-zA-Z]+(?:\s[A-Z][a-zA-Z]+){0,2})/)
  if (match) {
    const candidate = match[1].trim()
    const firstWord = candidate.split(' ')[0].toLowerCase()
    if (!NON_LOCATION_WORDS.has(firstWord)) return candidate
  }

  return null
}

/**
 * Returns the substring that reads as a date reference (a month name, a
 * weekday, an ordinal day, a relative phrase like "in 6 weeks", or a
 * numeric date), or null if the prompt doesn't seem to mention one.
 *
 * This is necessarily best-effort — natural-language dates are open-ended —
 * so it favors common phrasings over exhaustive coverage.
 */
export function parseDateHint(prompt: string): string | null {
  const text = prompt.toLowerCase()

  const month = MONTHS.find((m) => text.includes(m))
  if (month) return month

  const weekday = WEEKDAYS.find((d) => text.includes(d))
  if (weekday) return weekday

  const relative = text.match(/\bin\s+\d+\s+(days?|weeks?|months?)\b/)
  if (relative) return relative[0]

  if (/\bnext\s+(week|month|year)\b/.test(text)) return text.match(/next\s+(week|month|year)/)![0]

  const ordinal = text.match(/\b\d{1,2}(st|nd|rd|th)\b/)
  if (ordinal) return ordinal[0]

  const numeric = text.match(/\b\d{1,2}[/-]\d{1,2}([/-]\d{2,4})?\b/)
  if (numeric) return numeric[0]

  if (/\btoday\b|\btomorrow\b/.test(text)) return text.match(/today|tomorrow/)![0]

  return null
}
