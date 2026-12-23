import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { programs } from '@/lib/content'
import type { Program } from '@/types'

interface FrontProps {
  title: string
  area: Program['area']
  board?: boolean
}

function Front({ title, area, board = false }: FrontProps) {
  return (
    <div className={cn('flex', board ? 'on-dark bg-verde text-white' : 'bg-arena text-grafito')}>
      <div
        className={cn(
          'flex w-full flex-col px-5 py-14 sm:px-8 lg:max-w-[40rem] lg:px-10 lg:py-20',
          !board && 'lg:ml-auto',
        )}
      >
        <h3 className={cn('font-display text-cifra uppercase', board && 'text-arena')}>{title}</h3>
        <ul className="mt-6 flex flex-1 flex-col">
          {programs
            .filter((program) => program.area === area)
            .map((program) => (
              <li
                key={program.title}
                className={cn(
                  'grid flex-1 content-start gap-x-8 gap-y-2 border-t-2 py-6 sm:grid-cols-2',
                  board ? 'border-arena/40' : 'border-grafito/30',
                )}
              >
                <h4 className="text-balance font-display text-4xl uppercase leading-none">
                  {program.title}
                </h4>
                <div>
                  <p>{program.description}</p>
                  <ul className={cn('mt-3 text-sm font-semibold', board && 'text-arena')}>
                    {program.topics.map((topic) => (
                      <li key={topic} className="py-0.5">
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </div>
  )
}

export default function Programs() {
  return (
    <section id="programas">
      <Container className="py-16 lg:py-20">
        <SectionHeading
          title="Cuerpo y mente en formación"
          description="Dos frentes de trabajo para un solo objetivo."
          className="max-w-none"
        />
      </Container>
      <div className="grid lg:grid-cols-2">
        <Front title="En el campo" area="Física" />
        <Front title="En el aula" area="Académica" board />
      </div>
    </section>
  )
}
