import type { EventCategory } from '@/types'

const categories: EventCategory[] = [
  'Birthday',
  'Wedding',
  'Corporate',
  'Baby Shower',
  'Housewarming',
]

interface CategoryChipsProps {
  value: EventCategory | null
  onChange: (value: EventCategory | null) => void
}

export function CategoryChips({ value, onChange }: CategoryChipsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {categories.map((category) => {
        const active = value === category
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(active ? null : category)}
            aria-pressed={active}
            className={`focus-ring rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.97] ${
              active
                ? 'border-transparent bg-gradient-to-r from-primary to-primary-light text-white shadow-[0_8px_20px_-8px_rgba(91,79,232,0.55)]'
                : 'border-border bg-surface text-ink-soft hover:border-primary/30 hover:text-ink'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
