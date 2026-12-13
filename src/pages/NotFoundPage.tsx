import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import { buttonClass } from '@/lib/button'

export default function NotFoundPage() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-7xl uppercase text-verde">404</h1>
      <p className="mb-8 mt-2 text-lg">Esta ruta no está en el circuito.</p>
      <Link to="/" className={buttonClass()}>
        Volver al inicio
      </Link>
    </Container>
  )
}
