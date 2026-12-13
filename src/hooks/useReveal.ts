import { useEffect, useRef, useState } from 'react'

/** Marca un elemento como visible la primera vez que entra en pantalla. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  // Sin IntersectionObserver el contenido se muestra directamente.
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const element = ref.current
    if (!element || visible) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [visible])

  return { ref, visible }
}
