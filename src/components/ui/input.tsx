import * as React from 'react'
import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      className={cn(
        'flex h-11 w-full rounded-xl border border-border bg-surface px-4 py-2 text-sm text-ink placeholder:text-muted-soft focus-ring transition-colors',
        'focus-visible:border-primary/40',
        className
      )}
      {...props}
    />
  )
}

export { Input }
