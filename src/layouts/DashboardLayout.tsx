import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import Container from '@/components/ui/Container'
import { useAuth } from '@/hooks/useAuth'
import { buttonClass } from '@/lib/button'
import { cn } from '@/lib/cn'

const tabs = [
  { to: '/panel/perfil', label: 'Mi perfil' },
  { to: '/panel/progreso', label: 'Mi progreso' },
  { to: '/panel/clases', label: 'Mis clases' },
]

export default function DashboardLayout() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <>
      <div className="on-dark bg-verde pt-10">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-display text-4xl uppercase text-white">
              Hola, <span className="break-all text-arena">{user?.name || user?.email}</span>
            </p>
            <button type="button" onClick={handleSignOut} className={buttonClass('outlineLight')}>
              Cerrar sesión
            </button>
          </div>
          <nav aria-label="Panel" className="mt-8 flex flex-wrap gap-1">
            {tabs.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-2 font-display text-xl uppercase',
                    isActive ? 'bg-white text-verde' : 'text-white hover:text-arena',
                  )
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        </Container>
      </div>
      <Container className="min-h-[50vh] py-10">
        <Outlet />
      </Container>
    </>
  )
}
