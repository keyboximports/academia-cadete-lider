import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { steps } from '@/lib/content'

export default function Steps() {
  return (
    <section id="camino" className="scroll-mt-16 bg-arena/30 py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Cómo trabajamos"
            title="Tu camino al ingreso"
            description="Cuatro etapas claras, desde el primer día hasta la convocatoria."
          />
        </Reveal>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal className="h-full border-t-8 border-verde bg-white p-6">
                <span className="font-display text-6xl leading-none text-verde" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-3xl uppercase">{step.title}</h3>
                <p className="mt-2">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
