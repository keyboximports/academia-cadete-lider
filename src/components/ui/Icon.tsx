import type { IconName } from '@/types'

const paths: Record<IconName, string> = {
  circuit: 'M4 18l4-12 4 9 3-6 5 9M3 21h18',
  stopwatch: 'M12 8v5l3 2M9 2h6M12 2v3M19 6l-2 2M12 21a8 8 0 100-16 8 8 0 000 16z',
  target:
    'M12 2v4M12 18v4M2 12h4M18 12h4M12 19a7 7 0 100-14 7 7 0 000 14zM12 13a1 1 0 100-2 1 1 0 000 2z',
  brain:
    'M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V6a2 2 0 00-3-2zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1',
  book: 'M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14',
  compass: 'M12 22a10 10 0 100-20 10 10 0 000 20zM16 8l-2 6-6 2 2-6z',
  waves:
    'M2 7c3-3 4 3 7 0s4 3 7 0 3 0 6 0M2 13c3-3 4 3 7 0s4 3 7 0 3 0 6 0M2 19c3-3 4 3 7 0s4 3 7 0 3 0 6 0',
  pin: 'M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12zM12 12a2 2 0 100-4 2 2 0 000 4z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  whatsapp: 'M3 21l2-5a9 9 0 113 3zM9 8c-1 3 4 8 7 7l1-2-3-1-1 1c-2-1-3-2-3-3l1-1-1-2z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5L5 19',
  check: 'M4 12l5 5L20 6',
  alert: 'M12 3l10 18H2zM12 10v5M12 18v.5',
}

export default function Icon({
  name,
  className = 'h-6 w-6',
}: {
  name: IconName
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  )
}
