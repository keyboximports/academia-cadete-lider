import type { IconName } from '@/types'

const paths: Record<IconName, string> = {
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
