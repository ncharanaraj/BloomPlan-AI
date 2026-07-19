import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@/lib/utils'

function Progress({
  className,
  value,
  indicatorColor,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & { indicatorColor?: string }) {
  return (
    <ProgressPrimitive.Root
      className={cn('relative h-2 w-full overflow-hidden rounded-full bg-border-soft', className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="h-full w-full flex-1 rounded-full transition-transform duration-700 ease-out"
        style={{
          transform: `translateX(-${100 - (value ?? 0)}%)`,
          backgroundColor: indicatorColor ?? 'var(--color-primary)',
        }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
