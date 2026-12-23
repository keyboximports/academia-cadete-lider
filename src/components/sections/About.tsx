import Container from '@/components/ui/Container'
import { cn } from '@/lib/cn'
import { vacancies } from '@/lib/content'
import { site } from '@/lib/site'

const YOUR_PLACE = 27

const pillars = [
  {
    title: 'Misión',
    text: 'Formar postulantes con condición física, base académica y carácter para afrontar el proceso de admisión a la PNP.',
  },
  {
    title: 'En Trujillo',
    text: `Entrenamos en ${site.city}, con jornadas en campo abierto y clases presenciales.`,
  },
]

function Cadet({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 46" className={className} fill="currentColor" aria-hidden="true">
      <path d="M5 9Q20-3 35 9l-5 6H10zM12 17h16v5a8 8 0 0 1-16 0zM2 46c0-10 6-14 13-14l5 5 5-5c7 0 13 4 13 14z" />
    </svg>
  )
}

export default function About() {
  return (
    <section id="academia" className="bg-arena py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
          <div>
            <h2 className="font-display text-titulo uppercase">
              Solo {vacancies} alumnos. <span className="text-verde">Enseñanza premium</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg">
              Buscamos únicamente {vacancies} alumnos porque nuestra enseñanza es premium y
              personalizada. Así nos enfocamos en cada uno desde el primer momento: conocemos tu
              punto de partida, armamos tu plan y seguimos tu avance de cerca, con un solo objetivo:{' '}
              <strong>que ingreses a la primera.</strong>
            </p>
          </div>
          <figure>
            <ul
              className="formacion grid grid-cols-10 gap-x-1.5 gap-y-3 sm:gap-x-3 sm:gap-y-5"
              aria-hidden="true"
            >
              {Array.from({ length: vacancies }, (_, index) => (
                <li key={index}>
                  <Cadet
                    className={cn('w-full', index === YOUR_PLACE ? 'text-white' : 'text-verde')}
                  />
                </li>
              ))}
            </ul>
            <figcaption className="mt-6 flex items-center gap-3 border-t-2 border-verde pt-4 font-semibold">
              <Cadet className="w-6 shrink-0 text-white" />
              Una formación de {vacancies}. Este puede ser tu lugar.
            </figcaption>
          </figure>
        </div>
        <div className="mt-16 grid gap-8 border-t-2 border-grafito pt-8 md:grid-cols-2 lg:mt-20 lg:gap-16">
          {pillars.map((pillar) => (
            <div key={pillar.title}>
              <h3 className="font-display text-4xl uppercase">{pillar.title}</h3>
              <p className="mt-2 max-w-lg">{pillar.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
