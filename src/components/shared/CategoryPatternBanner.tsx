import type { LucideIcon } from 'lucide-react'

interface CategoryPatternBannerProps {
  icon: LucideIcon
  gradient: string
  className?: string
  /** Larger variant shows more layered icons — used for the vendor details hero. */
  size?: 'sm' | 'lg'
}

export function CategoryPatternBanner({
  icon: Icon,
  gradient,
  className = '',
  size = 'sm',
}: CategoryPatternBannerProps) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: gradient }}
      aria-hidden="true"
    >
      {size === 'lg' ? (
        <>
          <Icon className="absolute -top-8 -right-10 h-48 w-48 text-white/15" strokeWidth={1.1} />
          <Icon className="absolute -bottom-10 -left-8 h-36 w-36 -rotate-12 text-white/10" strokeWidth={1.1} />
          <Icon className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-6 text-white/20" strokeWidth={1.3} />
        </>
      ) : (
        <>
          <Icon className="absolute -top-3 -right-3 h-20 w-20 text-white/20" strokeWidth={1.4} />
          <Icon className="absolute -bottom-4 -left-2 h-14 w-14 -rotate-12 text-white/15" strokeWidth={1.4} />
        </>
      )}
    </div>
  )
}
