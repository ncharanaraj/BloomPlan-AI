import { useState, type FormEvent } from 'react'
import { UserPlus, X, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import type { Guest } from '@/types'

const rsvpVariant = {
  confirmed: 'mint',
  pending: 'amber',
  declined: 'outline',
} as const

const rsvpLabel = {
  confirmed: 'Confirmed',
  pending: 'Pending',
  declined: 'Declined',
} as const

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function GuestListCard({ guests: initialGuests }: { guests: Guest[] }) {
  const [guests, setGuests] = useState(initialGuests)
  const [name, setName] = useState('')
  const [relation, setRelation] = useState('')

  function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setGuests((prev) => [
      {
        id: `guest-${Date.now()}`,
        name: name.trim(),
        relation: relation.trim() || 'Guest',
        rsvp: 'pending',
        plusOne: false,
      },
      ...prev,
    ])
    setName('')
    setRelation('')
  }

  function handleRemove(id: string) {
    setGuests((prev) => prev.filter((g) => g.id !== id))
  }

  const confirmed = guests.filter((g) => g.rsvp === 'confirmed').length

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>Guest list</CardTitle>
        <CardDescription>
          {confirmed} confirmed of {guests.length} invited
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <form onSubmit={handleAdd} className="mb-5 flex shrink-0 flex-col gap-2 sm:flex-row">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Guest name"
            className="sm:flex-[1.3]"
          />
          <Input
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            placeholder="Relation (optional)"
            className="sm:flex-1"
          />
          <Button type="submit" variant="outline" size="default" className="shrink-0">
            <UserPlus className="h-4 w-4" />
            Add
          </Button>
        </form>

        {guests.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-border py-10 text-center">
            <Users className="h-6 w-6 text-primary" />
            <p className="mt-3 text-sm font-medium text-ink">No guests yet</p>
            <p className="mt-1 text-sm text-muted">Add your first guest above.</p>
          </div>
        ) : (
          <ul className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto pr-1">
            {guests.map((guest) => (
              <li
                key={guest.id}
                className="group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-bg"
              >
                <Avatar>
                  <AvatarFallback>{initials(guest.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{guest.name}</p>
                  <p className="truncate text-xs text-muted-soft">
                    {guest.relation}
                    {guest.plusOne ? ' \u00b7 +1' : ''}
                  </p>
                </div>
                <Badge variant={rsvpVariant[guest.rsvp]}>{rsvpLabel[guest.rsvp]}</Badge>
                <button
                  type="button"
                  onClick={() => handleRemove(guest.id)}
                  aria-label={`Remove ${guest.name}`}
                  className="focus-ring flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-soft opacity-0 transition-all hover:bg-rose/10 hover:text-[#C8365F] group-hover:opacity-100"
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
