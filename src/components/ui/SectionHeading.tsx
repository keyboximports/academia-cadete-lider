import { cn } from '@/lib/cn'

interface Props {
  eyebrow: string
  title: string
  description?: string
  onDark?: boolean
}

export default function SectionHeading({ eyebrow, title, description, onDark = false }: Props) {
  return (
    <header className="mb-10 max-w-2xl">
      <p
        className={cn(
          'mb-2 border-l-8 pl-3 text-sm font-bold uppercase tracking-[0.2em]',
          onDark ? 'border-arena text-arena' : 'border-arena text-verde',
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'font-display text-5xl uppercase leading-none sm:text-6xl',
          onDark ? 'text-white' : 'text-grafito',
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-lg', onDark ? 'text-white' : 'text-grafito')}>{description}</p>
      )}
    </header>
  )
}
