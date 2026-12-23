import type { ReactNode } from 'react'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

export default function Notice({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 border-l-8 border-verde bg-arena p-4 text-sm font-semibold text-grafito',
        className,
      )}
    >
      <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0" />
      <div>{children}</div>
    </div>
  )
}
