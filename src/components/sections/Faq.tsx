import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { faqs } from '@/lib/content'

export default function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-16 bg-arena/30 py-20">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionHeading eyebrow="Antes de postular" title="Preguntas frecuentes" />
        </Reveal>
        <Reveal className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-2 border-verde bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  className="font-display text-3xl leading-none text-verde transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="border-t-2 border-arena p-4">{faq.answer}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
