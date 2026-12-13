import Container from '@/components/ui/Container'
import { site } from '@/lib/site'

export default function LegalPage() {
  return (
    <Container className="max-w-3xl space-y-4 py-16">
      <h1 className="font-display text-6xl uppercase text-verde">Privacidad y términos</h1>
      <p className="border-l-8 border-arena pl-4 font-semibold">
        Texto base de ejemplo. Debe revisarlo un asesor legal antes de publicar.
      </p>
      <h2 className="font-display text-3xl uppercase">Datos personales</h2>
      <p>
        {site.name} usa los datos que registras (nombre, correo, teléfono y mensajes) solo para
        gestionar tu cuenta, tu matrícula y responder tus consultas, conforme a la Ley N.° 29733,
        Ley de Protección de Datos Personales.
      </p>
      <p>
        Puedes solicitar el acceso, rectificación, cancelación u oposición sobre tus datos
        escribiendo a {site.email || '[correo por completar]'}.
      </p>
      <h2 className="font-display text-3xl uppercase">Condiciones del servicio</h2>
      <p>
        La academia brinda preparación y no garantiza el ingreso a ninguna institución. Los
        requisitos y fechas de admisión los define únicamente la PNP.
      </p>
    </Container>
  )
}
