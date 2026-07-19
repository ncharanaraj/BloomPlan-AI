import { useState, type FormEvent } from 'react'
import { Check, Circle, Clock, Plus, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { TimelineStep } from '@/types'

const statusStyles = {
  done: {
    dot: 'bg-mint text-white',
    icon: Check,
    line: 'bg-mint/40',
  },
  current: {
    dot: 'bg-primary text-white ring-4 ring-primary/15',
    icon: Clock,
    line: 'bg-border',
  },
  upcoming: {
    dot: 'bg-border-soft text-muted-soft',
    icon: Circle,
    line: 'bg-border',
  },
} as const

const STATUS_CYCLE: Record<TimelineStep['status'], TimelineStep['status']> = {
  upcoming: 'current',
  current: 'done',
  done: 'upcoming',
}

export function TimelineCard({ steps: initialSteps }: { steps: TimelineStep[] }) {
  const [steps, setSteps] = useState(initialSteps)
  const [title, setTitle] = useState('')
  const [offset, setOffset] = useState('')

  function updateStep(id: string, patch: Partial<TimelineStep>) {
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  function cycleStatus(id: string) {
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: STATUS_CYCLE[s.status] } : s))
    )
  }

  function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setSteps((prev) => [
      ...prev,
      {
        id: `step-${Date.now()}`,
        title: title.trim(),
        description: '',
        offset: offset.trim() || 'Unscheduled',
        status: 'upcoming',
      },
    ])
    setTitle('')
    setOffset('')
  }

  function handleRemove(id: string) {
    setSteps((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Timeline</CardTitle>
        <CardDescription>Your countdown to the big day — click a step's dot to update its status</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAdd} className="mb-4 flex flex-col gap-2 sm:flex-row">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a step"
            className="sm:flex-[1.4]"
          />
          <Input
            value={offset}
            onChange={(e) => setOffset(e.target.value)}
            placeholder="When (e.g. 4 weeks before)"
            className="sm:flex-1"
          />
          <Button type="submit" variant="outline" size="default" className="shrink-0">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </form>

        <ol className="flex flex-col">
          {steps.map((step, i) => {
            const style = statusStyles[step.status]
            const Icon = style.icon
            const isLast = i === steps.length - 1
            return (
              <li key={step.id} className="group relative flex gap-4 pb-7 last:pb-0">
                {!isLast && (
                  <span
                    className={`absolute left-[15px] top-8 h-[calc(100%-1.75rem)] w-px ${style.line}`}
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  onClick={() => cycleStatus(step.id)}
                  aria-label={`Cycle status for ${step.title} (currently ${step.status})`}
                  title="Click to update status"
                  className={`focus-ring relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 ${style.dot}`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                </button>
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                    <input
                      value={step.title}
                      onChange={(e) => updateStep(step.id, { title: e.target.value })}
                      className="focus-ring min-w-0 flex-1 rounded-md bg-transparent px-1 py-0.5 text-sm font-semibold text-ink focus:bg-bg"
                    />
                    <div className="flex shrink-0 items-center gap-1">
                      <input
                        value={step.offset}
                        onChange={(e) => updateStep(step.id, { offset: e.target.value })}
                        className="focus-ring w-32 rounded-md bg-transparent px-1 py-0.5 text-right text-xs font-medium uppercase tracking-wide text-muted-soft focus:bg-bg"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemove(step.id)}
                        aria-label={`Remove ${step.title}`}
                        className="focus-ring flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-soft opacity-0 transition-all hover:bg-rose/10 hover:text-[#C8365F] group-hover:opacity-100"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={step.description}
                    onChange={(e) => updateStep(step.id, { description: e.target.value })}
                    rows={1}
                    placeholder="Add a description"
                    className="focus-ring mt-1 w-full resize-none rounded-md bg-transparent px-1 py-0.5 text-sm text-muted focus:bg-bg"
                  />
                </div>
              </li>
            )
          })}
        </ol>
      </CardContent>
    </Card>
  )
}
