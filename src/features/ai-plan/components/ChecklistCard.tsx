import { useState, type FormEvent } from 'react'
import { PartyPopper, Plus, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { ChecklistItem } from '@/types'

export function ChecklistCard({ items: initialItems }: { items: ChecklistItem[] }) {
  const [items, setItems] = useState(initialItems)
  const [label, setLabel] = useState('')
  const doneCount = items.filter((i) => i.done).length
  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0

  function toggle(id: string) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    )
  }

  function updateLabel(id: string, value: string) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, label: value } : item)))
  }

  function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!label.trim()) return
    setItems((prev) => [
      ...prev,
      { id: `check-${Date.now()}`, label: label.trim(), category: 'Custom', done: false },
    ])
    setLabel('')
  }

  function handleRemove(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Checklist</CardTitle>
        <CardDescription>
          {doneCount} of {items.length} tasks done
        </CardDescription>
        <Progress value={pct} className="mt-2" />
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAdd} className="mb-4 flex gap-2">
          <Input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Add a task"
            className="flex-1"
          />
          <Button type="submit" variant="outline" size="default" className="shrink-0">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </form>

        {items.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border py-10 text-center">
            <PartyPopper className="h-6 w-6 text-primary" />
            <p className="mt-3 text-sm font-medium text-ink">All caught up</p>
            <p className="mt-1 text-sm text-muted">Nothing left on this list.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li
                key={item.id}
                className="group flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-bg"
              >
                <Checkbox
                  checked={item.done}
                  onCheckedChange={() => toggle(item.id)}
                  className="mt-2.5"
                />
                <div className="min-w-0 flex-1">
                  <input
                    value={item.label}
                    onChange={(e) => updateLabel(item.id, e.target.value)}
                    className={`focus-ring w-full rounded-md bg-transparent px-1 py-0.5 text-sm font-medium transition-colors focus:bg-bg ${
                      item.done ? 'text-muted-soft line-through' : 'text-ink'
                    }`}
                  />
                  <span className="px-1 text-xs text-muted-soft">{item.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.label}`}
                  className="focus-ring mt-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-soft opacity-0 transition-all hover:bg-rose/10 hover:text-[#C8365F] group-hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
