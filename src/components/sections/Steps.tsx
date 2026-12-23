import Chevrons from '@/components/ui/Chevrons'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { steps } from '@/lib/content'

// Cada etapa es un peldaño más alto; en el celular, uno más ancho.
const rise = [
  'ml-[4.5rem] sm:ml-0 lg:min-h-[14rem]',
  'ml-12 sm:ml-0 lg:min-h-[19rem]',
  'ml-6 sm:ml-0 lg:min-h-[24rem]',
  'lg:min-h-[29rem]',
]

export default function Steps() {
  return (
    <section id="camino" className="pt-20 lg:pt-28">
      <Container>
        <SectionHeading
          title="Tu camino al ingreso"
          description="Cuatro etapas claras, desde el primer día hasta la convocatoria."
          className="lg:max-w-[46%]"
        />
        <ol className="on-dark mt-12 grid gap-1 text-white sm:grid-cols-2 lg:-mt-32 lg:grid-cols-4 lg:items-end">
          {steps.map((step, index) => (
            <li key={step.title} className={cn('bg-verde p-6 lg:p-8', rise[index])}>
              <Chevrons count={index + 1} className="text-arena" />
              <h3 className="mt-5 font-display text-4xl uppercase leading-none">{step.title}</h3>
              <p className="mt-3">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
