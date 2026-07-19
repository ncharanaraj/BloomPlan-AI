import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Sparkles,
  Wand2,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Circle,
} from 'lucide-react'
import { AppShell } from '@/components/shared/AppShell'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { CategoryChips } from '@/features/create-event/components/CategoryChips'
import { PetalField } from '@/components/shared/PetalField'
import { generateMockPlan } from '@/data/mockAI'
import { generatePlanWithGemini, isGeminiConfigured } from '@/lib/gemini'
import { savePlan } from '@/lib/plan-store'
import { addRecentEventFromPlan } from '@/lib/recent-events-store'
import { parseGuestCount, parseBudget, parseCity, parseDateHint } from '@/lib/prompt-parser'
import type { EventCategory } from '@/types'

const examplePrompts = [
  'Plan my engagement for 150 guests in Bangalore with ₹5 lakh budget on 12th December.',
  'Surprise 30th birthday next month for 40 friends in Goa, relaxed beach vibe, ₹1.2 lakh.',
  'Two-day company offsite on 15th September for 90 people in Hyderabad, ₹3.5 lakh budget.',
  'Baby shower on 20 August for 25 guests at home in Pune, pastel theme, ₹60,000.',
]

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function CreateEventPage() {
  const [prompt, setPrompt] = useState('')
  const [category, setCategory] = useState<EventCategory | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null)
  const navigate = useNavigate()
  const geminiEnabled = isGeminiConfigured()

  const requirements = useMemo(() => {
    const dateHint = parseDateHint(prompt)
    const guestCount = parseGuestCount(prompt)
    const city = parseCity(prompt)
    const budget = parseBudget(prompt)

    return [
      { key: 'date', label: 'Date', detected: Boolean(dateHint), preview: dateHint },
      {
        key: 'guests',
        label: 'Guest count',
        detected: guestCount !== null,
        preview: guestCount !== null ? `${guestCount} guests` : null,
      },
      { key: 'location', label: 'Location', detected: Boolean(city), preview: city },
      {
        key: 'budget',
        label: 'Budget',
        detected: budget !== null,
        preview: budget !== null ? formatCurrency(budget) : null,
      },
    ]
  }, [prompt])

  const missing = requirements.filter((r) => !r.detected)
  const hasEnoughText = prompt.trim().length > 6
  const canGenerate = hasEnoughText && missing.length === 0 && !isGenerating

  async function handleGenerate() {
    if (!canGenerate) return
    setIsGenerating(true)
    setFallbackNotice(null)

    let plan
    if (geminiEnabled) {
      try {
        plan = await generatePlanWithGemini(prompt.trim(), category)
      } catch (err) {
        console.error('Gemini generation failed, falling back to demo data:', err)
        setFallbackNotice(
          "Couldn't reach Gemini, so we've shown a demo plan instead. Your prompt wasn't wasted — try Generate again."
        )
        plan = generateMockPlan(prompt.trim(), category)
      }
    } else {
      // No API key configured — simulate the generation delay so the demo
      // still feels like a real AI call.
      await new Promise((resolve) => setTimeout(resolve, 1200))
      plan = generateMockPlan(prompt.trim(), category)
    }

    savePlan(plan)
    addRecentEventFromPlan(plan)
    navigate(`/plan/${plan.id}`)
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-2xl flex-col items-center pt-6 text-center">
        <div className="animate-bloom-in inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-ink-soft shadow-[var(--shadow-soft)]">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Describe it once, plan it all
        </div>
        <h1 className="animate-bloom-in mt-6 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          What are we planning?
        </h1>
        <p className="animate-bloom-in mt-4 max-w-lg text-muted">
          Tell BloomPlan AI the occasion, date, guest count, city, and budget
          in one sentence — we need all four to draft an accurate plan.
        </p>
        <Badge variant={geminiEnabled ? 'mint' : 'outline'} className="animate-bloom-in mt-4">
          {geminiEnabled ? 'Powered by Gemini' : 'Demo mode — using sample data'}
        </Badge>
      </div>

      <div className="relative mx-auto mt-10 max-w-2xl">
        <PetalField variant="subtle" className="-z-10" />
        <div className="animate-bloom-in rounded-3xl border border-border bg-surface p-3 shadow-[var(--shadow-card)]" style={{ animationDelay: '0.1s' }}>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Plan my engagement for 150 guests in Bangalore with ₹5 lakh budget on 12th December."
            rows={4}
            className="border-none bg-transparent px-4 py-3 text-lg shadow-none focus-visible:border-none"
            disabled={isGenerating}
          />

          <div className="flex flex-col gap-4 border-t border-border-soft px-4 pb-2 pt-4">
            <div>
              <p className="mb-2.5 text-xs font-medium uppercase tracking-wide text-muted-soft">
                We need these four to generate your plan
              </p>
              <div className="flex flex-wrap gap-2">
                {requirements.map((req) => (
                  <span
                    key={req.key}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      req.detected
                        ? 'border-mint/30 bg-mint/10 text-[#0F7A5C]'
                        : 'border-border bg-bg text-muted-soft'
                    }`}
                  >
                    {req.detected ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" />
                    )}
                    {req.detected && req.preview ? `${req.label}: ${req.preview}` : req.label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-medium uppercase tracking-wide text-muted-soft">
                Event type <span className="normal-case text-muted-soft/70">(optional)</span>
              </p>
              <CategoryChips value={category} onChange={setCategory} />
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <p className="hidden text-xs text-muted-soft sm:block">
                {missing.length === 0
                  ? 'Looks good — ready to generate.'
                  : `Still need: ${missing.map((m) => m.label.toLowerCase()).join(', ')}.`}
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={handleGenerate}
                disabled={!canGenerate}
                className="w-full sm:w-auto"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating your plan…
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4" />
                    Generate plan
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {fallbackNotice && (
          <div className="animate-bloom-in mt-4 flex items-start gap-2.5 rounded-2xl border border-amber/30 bg-amber/[0.08] px-4 py-3 text-sm text-ink-soft">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6300]" />
            {fallbackNotice}
          </div>
        )}

        <div className="animate-bloom-in mt-6" style={{ animationDelay: '0.2s' }}>
          <p className="mb-2.5 text-center text-xs font-medium uppercase tracking-wide text-muted-soft">
            Or try an example
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {examplePrompts.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setPrompt(example)}
                disabled={isGenerating}
                className="focus-ring max-w-full truncate rounded-full border border-border bg-surface px-4 py-2 text-xs text-ink-soft transition-colors hover:border-primary/30 hover:text-ink disabled:opacity-50"
                title={example}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
