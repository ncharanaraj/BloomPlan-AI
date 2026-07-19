interface PetalFieldProps {
  variant?: 'hero' | 'subtle'
  className?: string
}

/**
 * Signature background motif: soft, layered organic "petal" blobs that
 * evoke a blossoming flower rather than generic blurred circles.
 */
export function PetalField({ variant = 'hero', className = '' }: PetalFieldProps) {
  const opacity = variant === 'hero' ? 1 : 0.5
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <div
        className="petal-shape animate-drift absolute -top-24 -right-20 h-[26rem] w-[26rem] blur-3xl"
        style={{
          background:
            'linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 55%, transparent), color-mix(in srgb, var(--color-rose) 45%, transparent))',
        }}
      />
      <div
        className="petal-shape-alt animate-drift absolute top-1/3 -left-32 h-[22rem] w-[22rem] blur-3xl"
        style={{
          animationDelay: '-4s',
          background:
            'linear-gradient(135deg, color-mix(in srgb, var(--color-amber) 40%, transparent), color-mix(in srgb, var(--color-primary-light) 45%, transparent))',
        }}
      />
      <div
        className="petal-shape animate-drift absolute bottom-[-6rem] right-1/4 h-[18rem] w-[18rem] blur-3xl"
        style={{
          animationDelay: '-8s',
          background:
            'linear-gradient(135deg, color-mix(in srgb, var(--color-rose-light) 55%, transparent), color-mix(in srgb, var(--color-mint) 30%, transparent))',
        }}
      />
    </div>
  )
}
