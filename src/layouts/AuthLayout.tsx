import { Outlet } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Insignia from '@/components/ui/Insignia'
import Notice from '@/components/ui/Notice'
import { isDemoAuth } from '@/lib/auth'

export default function AuthLayout() {
  return (
    <div className="bg-verde py-12 lg:py-20">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <Insignia className="mx-auto hidden w-full max-w-md lg:block" />
        <div className="mx-auto w-full max-w-lg bg-white p-6 sm:p-10">
          {isDemoAuth && (
            <Notice className="mb-6">
              Modo demostración: la cuenta se guarda solo en este navegador. No uses una contraseña
              real.
            </Notice>
          )}
          <Outlet />
        </div>
      </Container>
    </div>
  )
}
