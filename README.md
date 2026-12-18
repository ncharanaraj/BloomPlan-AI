# BloomPlan AI

[![BloomPlan AI](https://raw.githubusercontent.com/ncharanaraj/ncharanaraj/main/BloomPlan.png)](https://bloomplanai.vercel.app/)

[Open the demo](https://bloomplanai.vercel.app/) · Try planning a 30-person meetup in Bengaluru. Adjust the budget, review the timeline and export the plan as a PDF.

An AI-first SaaS concept for event planning. Describe an event in one sentence
and get a full, editable plan back: budget breakdown, timeline, checklist,
guest list, a shareable invitation, vendor recommendations with contact info
and a map, and a gift registry. Plan generation calls the real Gemini API when
a key is configured, falling back to a deterministic mock generator
otherwise — either way, no custom backend of our own is required, since
everything besides the AI call itself runs on the client. See
[`HACKATHON.md`](./HACKATHON.md) for the problem statement, business case,
and roadmap.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui (Radix primitives + `class-variance-authority`)
- React Router

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a production build
in `dist/`, and `npm run lint` runs Oxlint.

## Pages

| Route              | Page         | Notes                                            |
| -------------------- | ------------ | --------------------------------------------------- |
| `/`                   | Landing page | Hero, features, CTA, footer                          |
| `/login`              | Login        | Mock sign-in + guest mode                            |
| `/dashboard`          | Dashboard    | Recent events grid + create event entry point (auth) |
| `/create`             | Create Event | Single AI prompt + optional category chips (auth)    |
| `/plan/:planId`       | AI Plan      | All eight modular plan cards for one event (auth)    |
| `/invite/:planId`     | Invite       | Public, standalone invitation — no sidebar, no auth  |

## Required fields

A plan can't be generated without a date, guest count, location, and budget
— without those, there's nothing solid to build a budget split or timeline
from. Rather than breaking the "one prompt" idea into a multi-field form,
Create Event parses the sentence live (`src/lib/prompt-parser.ts`) and shows
a small checklist of what's been picked up so far; **Generate** stays
disabled until all four are detected. The same parser also powers the mock
generator's extraction, so validation and generation always agree on what
counts as "found."

Date detection is inherently best-effort — natural language dates are
open-ended — so it recognizes month names, weekdays, ordinals ("12th"),
relative phrases ("next month", "in 6 weeks"), numeric dates, and
today/tomorrow, rather than attempting to parse literally anything.

Location detection checks a list of ~50 known Indian cities first
(case-insensitive), then falls back to matching a capitalized phrase after
"in"/"at"/"near" (e.g. "in Rishikesh", "near Ooty") — so it isn't limited to
the hardcoded list, but an unlisted city typed lowercase ("in rishikesh")
won't be recognized, since there's no way to tell a lowercase place name
from any other lowercase word without a real gazetteer.

## How the AI works

By default the app runs entirely on mocked data — no API key needed. Set
`VITE_GEMINI_API_KEY` (see `.env.example`) to switch on real generation via
the [Gemini API](https://ai.google.dev/), free to start at
[aistudio.google.com/apikey](https://aistudio.google.com/apikey):

```bash
cp .env.example .env.local
# paste your key into VITE_GEMINI_API_KEY, then:
npm run dev
```

With a key set, Create Event calls `gemini-3.5-flash` (`src/lib/gemini.ts`)
with a JSON schema matching the app's `AIPlan` shape, so the model returns
the summary, budget split, timeline, checklist, guest list, invitation copy,
vendor shortlist, and gift registry in one structured response. IDs and the
app's own color palette are filled in locally afterwards so the visuals stay
consistent no matter what content comes back. If the request fails for any
reason (no key, network error, rate limit), it falls back to the local mock
generator (`src/data/mockAI.ts`) automatically and shows a small inline
notice — the flow never dead-ends.

**Why there's no separate "vendors API" or "guest list API":** there isn't a
public, keyless API for "give me a realistic guest list" or "recommend
wedding vendors" — that's exactly the kind of open-ended generation an LLM is
for, which is why Gemini generates all eight sections together rather than
each card hitting a different service. Vendor names, ratings, and costs are
still AI-authored placeholders, not verified real businesses; wiring in an
actual local-business directory (e.g. Google Places) would need a
billing-enabled key kept behind a backend proxy, which is out of scope for
this static frontend but is a natural next step.

**Security note:** `VITE_`-prefixed env vars are bundled into the JS shipped
to the browser, so the key is visible to anyone who opens devtools. That's an
acceptable tradeoff for a local demo or hackathon judge to try, but before
putting this in front of real users, move the Gemini call behind a small
backend or serverless function that holds the key server-side instead.

## Vendor details

Vendor recommendations now include a Beauty & Grooming (salon/makeup) option
alongside Venue, Décor, Photography, Catering, and Entertainment — Gemini is
also nudged to add one when relevant (weddings, engagements, milestone
birthdays), but skips it for occasions like corporate offsites where it
wouldn't make sense.

**On images:** there's no free, keyless, keyword-searchable photo API left —
`source.unsplash.com` (which used to allow exactly this) was fully shut down,
and the real Unsplash/Pexels/Pixabay APIs all require an API key, which
brings back the same client-side exposure problem as any other key. Rather
than hotlink random stock photos that don't actually relate to a vendor's
category (which is what a keyless placeholder API like picsum.photos would
give you), every vendor and the invitation card use a **category-matched
icon banner** (`CategoryPatternBanner` + `getVendorCategoryIcon` /
`getEventCategoryIcon` in `src/lib/category-icons.ts`) — a scattered icon
pattern over the app's own gradient palette, picked by matching the
vendor's category string (venue → building, décor → flowers, catering →
utensils, photography → camera, entertainment → music note, beauty → sparkle)
or the event's category (wedding/engagement → heart, birthday → party popper,
corporate → briefcase, baby shower → baby, housewarming → home). This is
guaranteed to match the situation, unlike a random photo would, and has zero
network dependency or licensing risk.

Clicking any vendor opens a full profile (`VendorDetailsDialog`): a larger
version of the same category banner, address with an embedded
[OpenStreetMap](https://www.openstreetmap.org/) view (free, no API key),
phone/website with working `tel:`/website links, estimated cost, availability,
performance stats (events completed, on-time rate, repeat client rate,
response time), tags, and a few recent reviews.

Only `name`, `category`, `rating`, `estimatedCost`, and `reason` come from
the plan generator (mock or Gemini) — everything else
(`src/lib/vendor-enrich.ts`) is derived deterministically from those fields
plus the event's city, so the same vendor always looks the same across
renders. This keeps contact details and map pins consistent rather than
letting an LLM invent a phone number or coordinates it has no way of
actually knowing. Map coordinates are looked up from a small table of major
Indian cities and fall back to Bangalore's if the event's city isn't in that
table.

## Architecture

```
src/
  components/
    ui/       shadcn-style primitives (button, card, badge, progress, ...)
    shared/   cross-page pieces (AppShell, Navbar, Footer, EmptyState, Logo, PetalField)
  features/
    landing/        Landing page + its section components
    dashboard/       Dashboard page + EventCard
    create-event/    Create Event page + CategoryChips
    ai-plan/         AI Plan page + its 8 modular cards
  data/       mocked JSON-shaped data (recentEvents, mockAI)
  lib/        utils (cn, plan-store, gemini, recent-events-store)
  types/      shared TypeScript interfaces
```

Every generated plan (whether from Gemini or the mock generator) is kept in
`localStorage`, keyed by its own id (`src/lib/plan-store.ts`) — so each
plan's URL keeps resolving to itself even after other plans have been
generated since, and survives closing the tab.

Generating a plan also adds it to the Dashboard's "recent events" grid,
newest first (`src/lib/recent-events-store.ts`), ahead of the four built-in
demo events — so Create Event actually surfaces where you'd expect it,
rather than only being reachable via its own URL. This list is also kept in
`localStorage`, separate from the seed data in `src/data/recentEvents.ts`,
so the built-in demo cards are never mutated.

The invitation card's **Share** button copies a link to `/invite/:planId` —
a public, standalone page (`src/features/invite/InvitePage.tsx`) with no
sidebar and no login required, showing only the invitation (headline,
message, date, city). This is deliberately a different route from
`/plan/:planId`: guests receiving the link should see the invitation, not
your budget breakdown, guest list, or vendor picks. Both routes share the
same lookup logic (`src/lib/resolve-plan.ts`), so a link to one of the
dashboard's sample "recent events" works for anyone (no browser storage
involved), while a link to a freshly generated plan only resolves in the
browser that generated it — **there's no backend**, so pasting it to
someone else on a different device won't work, only reopening it yourself.
A real deployment would need the plan actually saved server-side for a
shared link to mean anything to a second person.

Each AI Plan card (`BudgetBreakdownCard`, `TimelineCard`, `ChecklistCard`,
`GuestListCard`, `InvitationCard`, `VendorRecommendationsCard`,
`GiftRegistryCard`, `EventSummaryCard`) is a self-contained component that
takes typed props and manages its own local interaction state, so pages
stay thin and cards are reusable on their own. Every list-shaped card
supports the same pattern — inline-editable fields, add a row, remove a
row: budget categories (label, allocated, spent — the progress bar updates
live as you type), timeline steps (title, description, when — click a
step's dot to cycle done/current/upcoming), checklist items, the guest
list, and the gift registry. None of this is persisted back to Gemini or
the mock generator; it's local state on the page, so edits don't survive a
refresh (the plan itself does, via `localStorage`, but not further edits
made to it after generation).

## Design

Signature look: a "petal field" of soft, organic gradient blobs (not generic
blurred circles) behind key moments — the hero, invitation card, and empty
states — paired with a warm violet/rose/amber palette, `Fraunces` for display
type and `Inter` for UI text, and a `bloom-in` entrance animation used
sparingly on first paint.
