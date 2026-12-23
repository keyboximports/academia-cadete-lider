import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { buttonClass } from '@/lib/button'
import { applyPath } from '@/lib/site'

/** En el celular, mantiene el botón de postulación a la mano entre la portada y el contacto. */
export default function MobileCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const contact = document.getElementById('contacto')
      const beforeContact = !contact || contact.getBoundingClientRect().top > window.innerHeight
      setVisible(window.scrollY > window.innerHeight * 0.8 && beforeContact)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  if (!visible) return null

  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-30 border-t-4 border-arena bg-verde p-3 md:hidden">
      <Link to={applyPath} className={buttonClass('arena', 'w-full')}>
        Postula ahora
      </Link>
    </div>
  )
}
