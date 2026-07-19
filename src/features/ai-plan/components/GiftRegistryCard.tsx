import { useState, type FormEvent } from 'react'
import { Gift, Plus, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { GiftItem } from '@/types'

function formatCurrency(amount: number) {
  return `\u20b9${amount.toLocaleString('en-IN')}`
}

export function GiftRegistryCard({ items: initialItems }: { items: GiftItem[] }) {
  const [items, setItems] = useState(initialItems)
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setItems((prev) => [
      {
        id: `gift-${Date.now()}`,
        name: name.trim(),
        price: Number(price) || 0,
        reservedBy: null,
      },
      ...prev,
    ])
    setName('')
    setPrice('')
  }

  function toggleReserved(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, reservedBy: item.reservedBy ? null : 'You' }
          : item
      )
    )
  }

  const reservedCount = items.filter((i) => i.reservedBy).length

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle>Gift registry</CardTitle>
          <CardDescription>
            {reservedCount} of {items.length} items reserved
          </CardDescription>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-rose/10 text-[#C8365F]">
          <Gift className="h-4.5 w-4.5" />
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAdd} className="mb-5 flex flex-col gap-2 sm:flex-row">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Wishlist item"
            className="sm:flex-[1.4]"
          />
          <Input
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ''))}
            placeholder="Price (₹)"
            inputMode="numeric"
            className="sm:flex-1"
          />
          <Button type="submit" variant="outline" className="shrink-0">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </form>

        {items.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border py-10 text-center">
            <Gift className="h-6 w-6 text-primary" />
            <p className="mt-3 text-sm font-medium text-ink">No wishlist items yet</p>
            <p className="mt-1 text-sm text-muted">Add something guests can reserve.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                  item.reservedBy
                    ? 'border-mint/30 bg-mint/[0.06]'
                    : 'border-border-soft bg-bg'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{item.name}</p>
                  <p className="text-xs text-muted-soft">{formatCurrency(item.price)}</p>
                  {item.reservedBy && (
                    <Badge variant="mint" className="mt-1.5">
                      Reserved by {item.reservedBy}
                    </Badge>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => toggleReserved(item.id)}
                  aria-pressed={!!item.reservedBy}
                  className={`focus-ring flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    item.reservedBy
                      ? 'bg-mint/15 text-[#0F7A5C]'
                      : 'bg-border-soft text-muted-soft hover:bg-primary/10 hover:text-primary'
                  }`}
                  title={item.reservedBy ? 'Mark as available' : 'Mark as reserved'}
                >
                  <CheckCircle2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
