import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from '@/components/Logo'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useAuth } from '@/hooks/useAuth'
import { buttonClass } from '@/lib/button'
import { cn } from '@/lib/cn'
import { applyPath, navItems } from '@/lib/site'

export default function Header() {
  const { user } = useAuth()
  const location = useLocation()
  const active = useActiveSection(location.pathname)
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
    <header className="on-dark sticky top-0 z-40 border-b border-arena/40 bg-verde">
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
          className={cn(
            open ? 'flex' : 'hidden',
            'absolute inset-x-0 top-full h-[calc(100dvh-4rem)] flex-col gap-2 overflow-y-auto bg-verde px-5 py-8 sm:px-8',
            'xl:static xl:flex xl:h-auto xl:flex-row xl:items-center xl:gap-6 xl:overflow-visible xl:p-0',
          )}
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active && item.to === `/#${active}` ? 'true' : undefined}
              className="py-2 font-display text-4xl uppercase text-white decoration-arena decoration-2 underline-offset-8 hover:text-arena aria-[current]:underline xl:font-sans xl:text-sm xl:font-semibold xl:normal-case"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to={user ? '/panel/perfil' : '/ingresar'}
            className="py-2 text-lg font-bold text-arena underline-offset-8 hover:underline xl:text-sm"
          >
            {user ? 'Mi panel' : 'Iniciar sesión'}
          </Link>
          {!user && (
            <Link to={applyPath} className={buttonClass('arena', 'mt-4 xl:mt-0')}>
              Postula ahora
            </Link>
          )}
        </nav>
      </Container>
    </header>
  )
}
