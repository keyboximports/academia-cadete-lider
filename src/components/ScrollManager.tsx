import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/** Desplaza a la sección indicada en el hash, o al inicio al cambiar de página. */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const firstVisit = useRef(true)

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    // En la primera carga se respeta la posición que ya tenía la persona.
    else if (!firstVisit.current) window.scrollTo(0, 0)
    firstVisit.current = false
  }, [pathname, hash, key])

  return null
}
