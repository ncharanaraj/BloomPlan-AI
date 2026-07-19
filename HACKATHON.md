# BloomPlan AI — Hackathon Submission

## The problem

Planning any mid-size event — an engagement, a milestone birthday, a company
offsite, a baby shower — means juggling five disconnected tools at once:

- A spreadsheet for the budget
- A WhatsApp group (or three) for guests and RSVPs
- Pinterest/Canva for invitations
- Word-of-mouth or Instagram for vendor discovery
- A notes app for the checklist and timeline

None of these talk to each other. Every plan starts from a blank page, and
putting the first draft together — a realistic budget split, a guest list,
a shortlist of vendors, an invitation — routinely costs a weekend before any
actual planning happens. Full-service planners solve this but are priced for
weddings with six-figure-dollar budgets, not a 40-person birthday or a
90-person offsite.

## Who this is for

Anyone planning a personal or small-team event who wants a running start
without hiring a planner: engaged couples, someone throwing a milestone
birthday, a startup organizing an offsite, new parents planning a baby
shower, a family moving into a new home. The common thread: they know the
basics (who, where, how many, how much) but not the twenty follow-up
decisions a planner would normally make for them.

## The solution

One sentence in — *"Plan my engagement for 150 guests in Bangalore with ₹5
lakh budget on 12th December"* — a complete, editable plan out: budget split
by category, a week-by-week timeline, a checklist, a starter guest list, a
draft invitation (with its own shareable public link), a vendor shortlist
with contact details and a map, and a gift registry. Every section is
immediately editable — add or remove guests, tick off checklist items, mark
gifts reserved — rather than a static AI output you have to rebuild
elsewhere.

The one-prompt input isn't a gimmick: it's the actual product decision. A
form with fifteen fields is exactly the friction that keeps this stuck in
spreadsheets. Requiring the model to have a date, guest count, city, and
budget before it generates anything (validated live as you type, not
discovered after a bad output) is what keeps the single sentence honest
instead of just producing something.

## What's real vs. mocked (and why that split is deliberate)

Being upfront about this is more useful to a judge than pretending it's all
production-ready:

| Piece | Status |
| --- | --- |
| Plan generation | **Real** — calls the Gemini API with a structured JSON schema; falls back to a deterministic mock generator if no key is set or the call fails, so the demo never dead-ends |
| Vendor contact info, map pins, performance stats, reviews | **Deterministic mock**, derived from the vendor's name + city rather than invented by an LLM (a hallucinated phone number presented as fact is worse than an honest placeholder) |
| Vendor/invitation imagery | **Real, but not photos** — a category-matched icon system, not stock photos, because every keyless photo API that would match a search term to an image (`source.unsplash.com`) has been shut down, and the ones that still work all require an API key, which can't be safely embedded in a client-only app |
| Maps | **Real** — live OpenStreetMap embeds, no key required |
| Auth | Mock (any email signs you in) + a working guest mode; this is a hackathon demo, not a credential store |
| Persistence | `localStorage`, not a database — plans and dashboard events persist per-browser, not across devices |
| Invitation sharing | Real, working public link (`/invite/:planId`) with no login required — but only resolves in the browser that generated it, since there's no backend yet |

The architecture is deliberately built so none of this is a rewrite later:
plan generation is a swappable function
(`generatePlanWithGemini`/`generateMockPlan` behind one call site), vendor
enrichment is a single pure function, and every card takes typed props —
plugging in a real backend replaces data sources, not UI.

## What we'd build next

**If we had another week (MVP hardening):**
- A real backend (Postgres/Supabase) replacing `localStorage`, so plans and
  invite links work across devices and for other people, not just the
  browser that created them
- Real accounts (email/OTP or OAuth) instead of the mock login
- Bulk invitation delivery (WhatsApp/SMS/email) with RSVP responses syncing
  back into the guest list automatically, instead of manual add/remove
- Targeted regeneration — "make the catering cheaper," "add 20 more
  guests" — as follow-up prompts against one section instead of
  regenerating the whole plan

**If we had another quarter (real vendor marketplace):**
- Actual vendor listings (Google Places or a direct-onboarding model) behind
  a backend proxy, so a real API key is never exposed client-side
- A vendor-side portal: claim a profile, respond to leads, manage calendar
  availability
- Booking + payment/escrow flow, turning the vendor shortlist from a
  read-only recommendation into an actual transaction
- Regional language support (Hindi and other regional languages), given the
  target market

**Longer-term / the actual business:**
- Commission on vendor bookings (marketplace model, similar in spirit to
  Urban Company or WeddingWire) once there's a real vendor network
- B2B white-label licensing to independent wedding/event planners who want
  this as a client-facing tool under their own brand
- Every booking and review feeds back into better vendor ranking — the data
  moat competitors without a live marketplace don't have
- A day-of coordination mode (checklist + timeline become a live event-day
  companion, potentially a WhatsApp bot handling last-minute logistics)

## Why this, and not just "ChatGPT for events"

Anyone can ask ChatGPT to plan an event and get a wall of text. The product
bet here is that a plan is only useful once it's *structured and editable*:
a budget you can adjust category by category, a guest list you can actually
add and remove people from, an invitation with its own shareable link, a
vendor list with real contact info and a map. That structure — not the AI
call itself — is most of the engineering in this repo, and it's what turns
a novelty output into something you'd actually use to plan a real event.

See [`README.md`](./README.md) for the technical setup, architecture, and
how to enable real Gemini generation.
