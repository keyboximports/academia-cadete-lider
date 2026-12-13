import { useCallback, useEffect, useRef } from 'react'
import { MIN_FILL_MS } from '@/lib/spam'

/** Detecta bots: campo trampa rellenado o formulario enviado demasiado rápido. */
export function useSpamGuard() {
  const trapRef = useRef<HTMLInputElement>(null)
  const openedAt = useRef(0)

  useEffect(() => {
    openedAt.current = Date.now()
  }, [])

  const looksAutomated = useCallback(
    () => Boolean(trapRef.current?.value) || Date.now() - openedAt.current < MIN_FILL_MS,
    [],
  )

  return { trapRef, looksAutomated }
}

export const SPAM_MESSAGE =
  'No pudimos enviar el formulario. Espera unos segundos e inténtalo otra vez.'
