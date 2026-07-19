# Demo Video Script — BloomPlan AI

Target length: **3 minutes**. Judges watch a lot of these — the first 15
seconds decide whether they lean in or start skimming. Lead with the
problem, not the tech stack.

## Before you hit record

- [ ] Set `VITE_GEMINI_API_KEY` in `.env.local` and confirm the "Powered by
      Gemini" badge shows on Create Event — a real API call on camera is
      worth more than any slide
- [ ] Clear `localStorage` (DevTools → Application → Local Storage → clear)
      so the dashboard starts from the 4 seed events, not last night's test runs
- [ ] Close other tabs/notifications; use a clean browser profile
- [ ] Have your example prompt typed out somewhere to paste (don't type it
      live — dead air while typing kills pacing)
- [ ] Screen resolution 1920×1080, browser zoom 100%
- [ ] Do one full silent run-through first to catch loading-state timing

---

## 0:00–0:15 — Hook (cold open on the problem, not the logo)

**Show:** a blank screen or a messy mock-up of scattered tools (spreadsheet,
WhatsApp, Pinterest) if you have one; otherwise just talk over the landing
page hero.

**Say:**
> "Planning any real event — an engagement, a birthday, a company offsite —
> means juggling a spreadsheet for the budget, a WhatsApp group for guests,
> Pinterest for invitations, and word-of-mouth for vendors. None of it talks
> to each other, and the first draft of a plan usually costs a whole
> weekend. BloomPlan AI turns one sentence into that entire first draft."

## 0:15–0:30 — What it is, in one line

**Show:** Landing page, scroll past hero into Features briefly.

**Say:**
> "It's an AI event planner. You describe the occasion once — date, guest
> count, city, budget — and you get back a complete, editable plan: budget,
> timeline, checklist, guest list, invitation, vendors, and a gift registry."

## 0:30–0:45 — Sign in

**Show:** Click "Start planning" → Login page → click **Continue as guest**.

**Say:**
> "No friction to try it — guest mode gets you straight in."

## 0:45–1:00 — Dashboard

**Show:** Dashboard with the seed events visible.

**Say:**
> "Every event you've planned lives here. Let's create a new one."

**Click:** "Create event"

## 1:00–1:40 — Create Event (the core interaction)

**Show:** Paste the prepared example prompt into the box, e.g.:
> *"Plan my engagement for 150 guests in Bangalore with ₹5 lakh budget on
> 12th December."*

Point out the **live requirement checklist** filling in as you paste (date,
guests, location, budget all turn green). Click a category chip
(Engagement). Click **Generate**.

**Say:**
> "It won't generate until it actually has what it needs — date, guest
> count, city, budget — because guessing at those produces a plan you can't
> trust. This is a real call to Gemini, not a canned response."

**Show:** the loading state, then the AI Plan page appearing.

## 1:40–2:35 — Tour the plan (this is the meat of the video — don't rush it)

Move through these quickly but let each one register for 3–4 seconds:

1. **Event Summary** — "Everything it understood from that one sentence."
2. **Budget breakdown** — hover the progress bars — "Split by category,
   tracked against what's actually spent."
3. **Timeline** — "A week-by-week countdown."
4. **Checklist** — tick one item — "Fully interactive, not static text."
5. **Guest list** — add a guest live — "Add or remove guests directly."
6. **Invitation card** — click **Share** — "This copies a public link — no
   login required for whoever opens it — showing only the invitation, not
   the full plan." *(Optional: paste the link into a new tab to prove it.)*
7. **Vendor recommendations** — click into one vendor — show the dialog:
   map, phone, performance stats, reviews. "Real map, real `tel:` link —
   contact details are generated deterministically per vendor, not
   hallucinated by the AI, which matters when it's a phone number."
8. **Gift registry** — mark one item reserved.

**Say (while moving through):**
> "Every one of these is independently editable. This isn't a wall of AI
> text — it's a working plan."

## 2:35–2:50 — Back to the dashboard

**Show:** Navigate back to Dashboard — the new event now appears at the top
of the grid.

**Say:**
> "And it's not a dead end — it shows up right on the dashboard where you'd
> expect it."

## 2:50–3:10 — Tech + what's honestly mocked

**Show:** Nothing new on screen — this can run over the dashboard or a quick
architecture diagram if you have one.

**Say:**
> "Under the hood: React, TypeScript, Vite, Tailwind. Plan generation really
> does call Gemini, with a deterministic fallback so the demo never breaks.
> Vendor contact details, map coordinates, and images are intentionally
> deterministic mock data, not AI-invented — we didn't want an LLM making up
> a phone number and presenting it as fact. Full breakdown of what's real
> versus mocked is in the repo's HACKATHON.md."

## 3:10–3:00 (close)

**Say:**
> "The bet here is that a plan is only useful if it's structured and
> editable, not just a paragraph of AI text. That's most of the engineering
> in this project — and it's what turns a novelty demo into something you'd
> actually use to plan a real event. Thanks for watching."

**Show:** Land back on the landing page or a title card with the repo link.

---

## Delivery notes

- Talk *over* the UI, don't narrate it ("now I'm clicking Create Event") —
  say what it means, not what your mouse is doing.
- Cut dead air in editing: loading spinners, page transitions, typing.
  Nobody needs to watch Gemini think for 3 real seconds.
- If your hackathon has a hard time limit, the first thing to cut is the
  gift registry beat (2:35 note) — everything else is worth keeping.
- Record the browser at 1920×1080 even if judges will watch on a phone;
  downscaling reads fine, upscaling doesn't.
