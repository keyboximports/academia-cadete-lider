const STEP = 9

/** Galones apilados, como los de un uniforme: uno por cada etapa alcanzada. */
export default function Chevrons({ count, className }: { count: number; className?: string }) {
  const height = 15 + STEP * (count - 1)
  return (
    <svg
      viewBox={`0 0 32 ${height}`}
      width="48"
      height={height * 1.5}
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: count }, (_, index) => (
        <path key={index} d={`M16 ${index * STEP}l16 9.500v5.500l-16-9.500-16 9.500v-5.500z`} />
      ))}
    </svg>
  )
}
