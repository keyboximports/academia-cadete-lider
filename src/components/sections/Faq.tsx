import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { faqs } from '@/lib/content'

export default function Faq() {
  return (
    <section id="preguntas" className="pb-20 pt-8 lg:pb-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <SectionHeading
          title="Preguntas frecuentes"
          className="lg:sticky lg:top-28 lg:self-start"
        />
        <div className="border-b-2 border-grafito">
          {faqs.map((faq) => (
            <details key={faq.question} className="pregunta group border-t-2 border-grafito">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold hover:text-verde [&::-webkit-details-marker]:hidden">
                {faq.question}
                <svg
                  viewBox="0 0 32 15"
                  className="w-6 shrink-0 rotate-180 text-verde transition-transform duration-300 group-open:rotate-0 motion-reduce:transition-none"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16 0l16 9.500v5.500l-16-9.500-16 9.500v-5.500z" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 text-lg">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
