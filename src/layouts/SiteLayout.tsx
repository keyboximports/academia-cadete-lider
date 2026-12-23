import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import ScrollManager from '@/components/ScrollManager'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function SiteLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-arena focus:p-3"
      >
        Saltar al contenido
      </a>
      <ScrollManager />
      <Header />
      <main id="contenido" className="flex-1">
        <Suspense fallback={<p className="p-10 text-center">Cargando…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
