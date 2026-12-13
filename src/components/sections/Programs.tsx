import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { programs } from '@/lib/content'

export default function Programs() {
  return (
    <section id="programas" className="on-dark scroll-mt-16 bg-verde py-20">
      <Container>
        <Reveal>
          <SectionHeading
            onDark
            eyebrow="Programas"
            title="Cuerpo y mente en formación"
            description="Dos frentes de trabajo para un solo objetivo."
          />
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <li key={program.title}>
              <Reveal className="h-full">
                <article className="h-full border-2 border-arena bg-white p-6 transition-transform hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="bg-verde p-3 text-arena">
                      <Icon name={program.icon} className="h-8 w-8" />
                    </span>
                    <span className="bg-arena px-3 py-1 text-xs font-bold uppercase tracking-widest">
                      {program.area}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-3xl uppercase leading-none">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm">{program.description}</p>
                  <ul className="mt-4 space-y-1 text-sm font-medium">
                    {program.topics.map((topic) => (
                      <li key={topic} className="flex gap-2">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-verde" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
