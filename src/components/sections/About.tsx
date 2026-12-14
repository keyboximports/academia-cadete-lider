import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { vacancies } from '@/lib/content'
import { site } from '@/lib/site'
import type { IconName } from '@/types'

const pillars: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'target',
    title: 'Misión',
    text: 'Formar postulantes con condición física, base académica y carácter para afrontar el proceso de admisión a la PNP.',
  },
  {
    icon: 'circuit',
    title: 'Trayectoria',
    text: 'Un método de trabajo por promociones: diagnóstico inicial, progresión semanal y simulacros antes de cada convocatoria.',
  },
  {
    icon: 'pin',
    title: 'En Trujillo',
    text: `Entrenamos en ${site.city}, con jornadas en campo abierto y clases presenciales.`,
  },
]

export default function About() {
  return (
    <section id="academia" className="scroll-mt-16 py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Sobre la academia"
            title="Disciplina que se entrena"
            description="En Academia Cadete Líder el examen se prepara en el campo y en el aula, con la misma exigencia."
          />
        </Reveal>
        <Reveal className="on-dark mb-6 border-l-8 border-arena bg-verde p-6 text-white sm:p-8">
          <h3 className="font-display text-4xl uppercase leading-none sm:text-5xl">
            Solo {vacancies} alumnos. <span className="text-arena">Enseñanza premium</span>
          </h3>
          <p className="mt-3 max-w-3xl text-lg">
            Buscamos únicamente {vacancies} alumnos porque nuestra enseñanza es premium y
            personalizada. Así nos enfocamos en cada uno desde el primer momento: conocemos tu punto
            de partida, armamos tu plan y seguimos tu avance de cerca, con un solo objetivo:{' '}
            <strong className="text-arena">que ingreses a la primera.</strong>
          </p>
        </Reveal>
        <ul className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <li key={pillar.title}>
              <Reveal className="h-full border-t-8 border-verde bg-arena/30 p-6">
                <Icon name={pillar.icon} className="h-10 w-10 text-verde" />
                <h3 className="mt-4 font-display text-3xl uppercase">{pillar.title}</h3>
                <p className="mt-2">{pillar.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
