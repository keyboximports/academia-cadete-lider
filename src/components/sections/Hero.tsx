import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Insignia from '@/components/ui/Insignia'
import { buttonClass } from '@/lib/button'
import { plans, programs, vacancies } from '@/lib/content'
import { applyPath, site } from '@/lib/site'

const field = programs.filter((program) => program.area === 'Física').length

const facts = [
  { value: String(vacancies), label: 'vacantes en total' },
  {
    value: String(programs.length),
    label: `programas: ${field} en el campo y ${programs.length - field} en el aula`,
  },
  {
    value: `S/ ${Math.min(...plans.map((plan) => plan.price))}`,
    label: 'al mes, el plan más económico',
  },
]

export default function Hero() {
  return (
    <section className="on-dark overflow-hidden bg-verde text-white">
      <Container className="grid items-center gap-x-10 gap-y-12 py-12 lg:min-h-[calc(100svh-10.5rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:py-10">
        <div>
          <p className="font-semibold text-arena">Postulantes PNP en {site.city}</p>
          <h1 className="mt-6 font-display text-cartel uppercase">
            <span className="entra-linea block">Fórjate </span>
            <span className="entra-linea block">
              como <span className="text-arena">líder</span>
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg sm:text-xl">
            Asesoría personalizada y enseñanza de calidad, en el campo y en el aula. Nuestra meta:{' '}
            <strong className="text-arena">que ingreses a la primera.</strong>
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to={applyPath} className={buttonClass('arena', 'min-h-14 px-10 text-2xl')}>
              Postula ahora
            </Link>
            <Link to="/#programas" className={buttonClass('outlineLight', 'min-h-14')}>
              Ver programas
            </Link>
          </div>
        </div>
        <Insignia className="mx-auto w-full max-w-sm lg:max-w-[min(31rem,54svh)]" />
      </Container>
      <div className="bg-grafito">
        <Container>
          <ul className="grid grid-cols-[auto_1fr] sm:grid-cols-3 sm:divide-x-2 sm:divide-arena/25">
            {facts.map((fact) => (
              <li
                key={fact.label}
                className="col-span-2 grid grid-cols-subgrid items-center gap-4 border-b-2 border-arena/25 py-4 last:border-b-0 sm:col-span-1 sm:flex sm:border-b-0 sm:px-6 sm:first:pl-0"
              >
                <span className="whitespace-nowrap font-display text-cifra text-arena">
                  {fact.value}
                </span>
                <span className="max-w-[11rem] text-sm leading-snug">{fact.label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
