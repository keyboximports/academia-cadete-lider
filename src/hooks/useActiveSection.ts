import { useEffect, useState } from 'react'

/** Devuelve el id de la sección que cruza el centro de la pantalla. */
export function useActiveSection(pathname: string): string {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(target.id)
          else setActive((current) => (current === target.id ? '' : current))
        }
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

  return active
}
