import { Outlet } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Notice from '@/components/ui/Notice'
import { isDemoAuth } from '@/lib/auth'

export default function AuthLayout() {
  return (
    <div className="bg-verde py-12">
      <Container className="max-w-lg">
        <div className="border-4 border-arena bg-white p-6 sm:p-8">
          {isDemoAuth && (
            <Notice className="mb-6">
              Modo demostración: la cuenta se guarda solo en este navegador. No uses una contraseña
              real.
            </Notice>
          )}
          <Outlet />
        </div>
        <div className="stripes h-3" aria-hidden="true" />
      </Container>
    </div>
  )
}
