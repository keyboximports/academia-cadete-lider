import type { Ref } from 'react'

/** Campo invisible para personas; los bots suelen rellenarlo. */
export default function Honeypot({ ref }: { ref: Ref<HTMLInputElement> }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Deja este campo vacío
        <input ref={ref} type="text" name="referencia_extra" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}
