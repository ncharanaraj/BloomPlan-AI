import { Link } from 'react-router-dom'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 focus-ring ${className}`}>
      <span className="relative flex h-8 w-8 items-center justify-center">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <path
            d="M16 4c3 3 3 7 0 10 -3-3-3-7 0-10Z"
            fill="var(--color-primary)"
          />
          <path
            d="M16 28c-3-3-3-7 0-10 3 3 3 7 0 10Z"
            fill="var(--color-rose)"
          />
          <path
            d="M4 16c3-3 7-3 10 0 -3 3-7 3-10 0Z"
            fill="var(--color-amber)"
          />
          <path
            d="M28 16c-3 3-7 3-10 0 3-3 7-3 10 0Z"
            fill="var(--color-mint)"
          />
          <circle cx="16" cy="16" r="3.4" fill="var(--color-ink)" />
        </svg>
      </span>
      <span className="font-display text-[1.15rem] font-medium tracking-tight text-ink">
        BloomPlan <span className="text-primary">AI</span>
      </span>
    </Link>
  )
}
