import ContactForm from '@/components/ContactForm'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { buttonClass } from '@/lib/button'
import { mapEmbedUrl, site, whatsappUrl } from '@/lib/site'

export default function Contact() {
  const whatsapp = whatsappUrl('Hola, quiero información sobre la matrícula.')

  return (
    <section id="contacto" className="scroll-mt-16 py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contacto"
            title="Preséntate"
            description="Resolvemos tus dudas sobre horarios, planes y matrícula."
          />
        </Reveal>
        <div className="grid gap-10 lg:grid-cols-2">
          <ContactForm />
          <div className="space-y-4">
            <iframe
              src={mapEmbedUrl}
              title={`Mapa de ${site.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-4 border-arena"
            />
            <p className="flex items-center gap-2 font-semibold">
              <Icon name="pin" className="h-5 w-5 text-verde" />
              {site.address || site.city}
            </p>
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noreferrer" className={buttonClass()}>
                <Icon name="whatsapp" /> Escríbenos por WhatsApp
              </a>
            ) : (
              <p className="flex items-center gap-2">
                <Icon name="whatsapp" className="h-5 w-5 text-verde" />
                WhatsApp: número por confirmar
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
