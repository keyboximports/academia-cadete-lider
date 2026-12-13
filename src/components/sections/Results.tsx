import Container from '@/components/ui/Container'
import Notice from '@/components/ui/Notice'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { resultsAreSample, stats, testimonials } from '@/lib/content'

export default function Results() {
  return (
    <section id="resultados" className="scroll-mt-16 bg-arena py-20">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Resultados" title="Las marcas hablan" />
        </Reveal>
        {resultsAreSample && (
          <Notice className="mb-8 bg-white">Cifras y testimonios de ejemplo, no reales.</Notice>
        )}
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <Reveal key={stat.label} className="flex flex-col-reverse bg-verde p-6 text-center">
              <dt className="text-sm font-semibold text-white">{stat.label}</dt>
              <dd className="font-display text-6xl text-arena">{stat.value}</dd>
            </Reveal>
          ))}
        </dl>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <li key={item.author}>
              <Reveal className="h-full">
                <figure className="h-full border-l-8 border-verde bg-white p-6">
                  <blockquote className="text-lg">“{item.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="block font-bold">{item.author}</span>
                    {item.detail}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
