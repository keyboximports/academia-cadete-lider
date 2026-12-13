import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from '@/components/Logo'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import { navItems } from '@/lib/site'

export default function Header() {
  const [openKey, setOpenKey] = useState<string | null>(null)
  const location = useLocation()
  // El menú queda abierto solo en la ubicación donde se abrió: al navegar se cierra solo.
  const open = openKey === location.key

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpenKey(null)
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
          onClick={() => setOpenKey(open ? null : location.key)}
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
        </nav>
      </Container>
    </header>
  )
}
