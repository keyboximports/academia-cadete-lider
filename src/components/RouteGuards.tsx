import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

const Loading = () => (
  <p role="status" className="py-24 text-center font-display text-3xl uppercase text-verde">
    Cargando…
  </p>
)

/** Solo para usuarios con sesión. */
export function ProtectedRoute() {
  const { user, loading } = useAuth()
  const { pathname } = useLocation()
  if (loading) return <Loading />
  return user ? <Outlet /> : <Navigate to="/ingresar" replace state={{ from: pathname }} />
}

/** Solo para visitantes: si ya hay sesión, lleva al panel. */
export function GuestRoute() {
  const { user, loading } = useAuth()
  const state = useLocation().state as { from?: string } | null
  if (loading) return <Loading />
  if (!user) return <Outlet />
  const target = state?.from?.startsWith('/panel/') ? state.from : '/panel/perfil'
  return <Navigate to={target} replace />
}
