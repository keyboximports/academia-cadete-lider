import { cn } from '@/lib/cn'

interface Props {
  title: string
  description?: string
  onDark?: boolean
  className?: string
}

export default function SectionHeading({ title, description, onDark = false, className }: Props) {
  return (
    <header className={cn('max-w-3xl', onDark ? 'text-white' : 'text-grafito', className)}>
      <h2 className="text-balance font-display text-titulo uppercase">{title}</h2>
      {description && <p className="mt-4 max-w-xl text-lg">{description}</p>}
    </header>
  )
}
