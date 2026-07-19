import { useState, type FormEvent } from 'react'
import { Wallet, Plus, X } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { BudgetCategory } from '@/types'

function formatCurrency(amount: number) {
  return `\u20b9${amount.toLocaleString('en-IN')}`
}

const NEW_CATEGORY_COLORS = [
  'var(--color-primary)',
  'var(--color-rose)',
  'var(--color-amber)',
  'var(--color-mint)',
  'var(--color-primary-light)',
]

export function BudgetBreakdownCard({
  categories: initialCategories,
}: {
  categories: BudgetCategory[]
}) {
  const [categories, setCategories] = useState(initialCategories)
  const [label, setLabel] = useState('')
  const [allocated, setAllocated] = useState('')

  const totalAllocated = categories.reduce((sum, c) => sum + c.allocated, 0)
  const totalSpent = categories.reduce((sum, c) => sum + c.spent, 0)

  function updateCategory(id: string, patch: Partial<BudgetCategory>) {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  }

  function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!label.trim()) return
    setCategories((prev) => [
      ...prev,
      {
        id: `budget-${Date.now()}`,
        label: label.trim(),
        allocated: Number(allocated) || 0,
        spent: 0,
        color: NEW_CATEGORY_COLORS[prev.length % NEW_CATEGORY_COLORS.length],
      },
    ])
    setLabel('')
    setAllocated('')
  }

  function handleRemove(id: string) {
    setCategories((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle>Budget breakdown</CardTitle>
          <CardDescription>
            {formatCurrency(totalSpent)} spent of {formatCurrency(totalAllocated)}
          </CardDescription>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Wallet className="h-4.5 w-4.5" />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <form onSubmit={handleAdd} className="mb-3 flex gap-2">
          <Input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Add a category"
            className="flex-[1.4]"
          />
          <Input
            value={allocated}
            onChange={(e) => setAllocated(e.target.value.replace(/[^0-9]/g, ''))}
            placeholder="Allocated (₹)"
            inputMode="numeric"
            className="flex-1"
          />
          <Button type="submit" variant="outline" size="default" className="shrink-0">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </form>

        <div className="flex flex-col gap-4">
          {categories.map((category) => {
            const pct = category.allocated
              ? Math.min(100, Math.round((category.spent / category.allocated) * 100))
              : 0
            return (
              <div key={category.id} className="group">
                <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                  <input
                    value={category.label}
                    onChange={(e) => updateCategory(category.id, { label: e.target.value })}
                    className="focus-ring min-w-0 flex-1 rounded-md bg-transparent px-1 py-0.5 font-medium text-ink focus:bg-bg"
                  />
                  <div className="flex shrink-0 items-center gap-1 text-muted">
                    <span className="font-mono">₹</span>
                    <input
                      value={category.spent}
                      onChange={(e) =>
                        updateCategory(category.id, {
                          spent: Number(e.target.value.replace(/[^0-9]/g, '')) || 0,
                        })
                      }
                      inputMode="numeric"
                      className="focus-ring w-20 rounded-md bg-transparent px-1 py-0.5 text-right font-mono focus:bg-bg"
                    />
                    <span>/</span>
                    <span className="font-mono">₹</span>
                    <input
                      value={category.allocated}
                      onChange={(e) =>
                        updateCategory(category.id, {
                          allocated: Number(e.target.value.replace(/[^0-9]/g, '')) || 0,
                        })
                      }
                      inputMode="numeric"
                      className="focus-ring w-20 rounded-md bg-transparent px-1 py-0.5 text-right font-mono focus:bg-bg"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemove(category.id)}
                      aria-label={`Remove ${category.label}`}
                      className="focus-ring ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-soft opacity-0 transition-all hover:bg-rose/10 hover:text-[#C8365F] group-hover:opacity-100"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <Progress value={pct} indicatorColor={category.color} />
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
