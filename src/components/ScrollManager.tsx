import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Desplaza a la sección indicada en el hash, o al inicio al cambiar de página. */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}
