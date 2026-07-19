import * as React from 'react'
import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(
        'flex w-full rounded-2xl border border-border bg-surface px-5 py-4 text-base text-ink placeholder:text-muted-soft focus-ring transition-colors resize-none',
        'focus-visible:border-primary/40',
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
