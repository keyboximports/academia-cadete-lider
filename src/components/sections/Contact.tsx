import { lazy, Suspense } from 'react'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import SectionHeading from '@/components/ui/SectionHeading'
import { buttonClass } from '@/lib/button'
import { mapEmbedUrl, site, whatsappUrl } from '@/lib/site'

const ContactForm = lazy(() => import('@/components/ContactForm'))

export default function Contact() {
  const whatsapp = whatsappUrl('Hola, quiero información sobre la matrícula.')

  return (
    <section id="contacto" className="on-dark bg-verde py-20 text-white lg:py-28">
      <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <SectionHeading
          onDark
          title="Preséntate"
          description="Resolvemos tus dudas sobre horarios, planes y matrícula."
        />
        <div className="bg-white p-6 text-grafito sm:p-10 lg:row-span-2">
          <Suspense fallback={<div className="min-h-[34rem]" />}>
            <ContactForm />
          </Suspense>
        </div>
        <div className="flex flex-col gap-5">
          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className={buttonClass('arena', 'min-h-14 self-start')}
            >
              <Icon name="whatsapp" /> Escríbenos por WhatsApp
            </a>
          )}
          <p className="flex items-center gap-3 text-lg font-semibold">
            <Icon name="pin" className="h-6 w-6 shrink-0 text-arena" />
            {site.address || site.city}
          </p>
          <iframe
            src={mapEmbedUrl}
            title={`Mapa de ${site.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="min-h-72 w-full flex-1 grayscale"
          />
        </div>
      </Container>
    </section>
  )
}
