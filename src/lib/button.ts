import { cn } from './cn'

const variants = {
  primary: 'bg-verde text-white hover:bg-grafito',
  arena: 'bg-arena text-grafito hover:bg-white',
  outlineLight: 'border-2 border-arena text-white hover:bg-arena hover:text-grafito',
  outlineDark: 'border-2 border-verde text-verde hover:bg-verde hover:text-white',
}

export type ButtonVariant = keyof typeof variants

export function buttonClass(variant: ButtonVariant = 'primary', className?: string): string {
  return cn(
    'inline-flex min-h-11 items-center justify-center gap-2 px-6 py-2 font-display text-xl uppercase tracking-wider',
    'transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 motion-reduce:transform-none disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    className,
  )
}
