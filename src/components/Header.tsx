import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from '@/components/Logo'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import { useAuth } from '@/hooks/useAuth'
import { buttonClass } from '@/lib/button'
import { applyPath, navItems } from '@/lib/site'

export default function Header() {
  const { user } = useAuth()
  const location = useLocation()
  const [menu, setMenu] = useState({ open: false, location })
  // Cualquier navegación (enlace, atrás o adelante) cierra el menú.
  if (menu.location !== location) setMenu({ open: false, location })
  const open = menu.open
  const setOpen = (value: boolean) => setMenu({ open: value, location })

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu((current) => ({ ...current, open: false }))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="on-dark sticky top-0 z-40 border-b-4 border-arena bg-verde">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        <button
          type="button"
          className="p-2 text-white xl:hidden"
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-b-4 border-arena bg-verde p-4 xl:static xl:flex xl:flex-row xl:items-center xl:gap-5 xl:border-0 xl:p-0`}
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="py-2 text-sm font-semibold text-white underline-offset-8 hover:text-arena hover:underline"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to={user ? '/panel/perfil' : '/ingresar'}
            className="py-2 text-sm font-bold text-arena underline-offset-8 hover:underline"
          >
            {user ? 'Mi panel' : 'Iniciar sesión'}
          </Link>
          {!user && (
            <Link to={applyPath} className={buttonClass('arena')}>
              Postula ahora
            </Link>
          )}
        </nav>
      </Container>
    </header>
  )
}
