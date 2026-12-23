import { Link } from 'react-router-dom'
import portada from '@/assets/portada.jpg'
import Container from '@/components/ui/Container'
import { buttonClass } from '@/lib/button'
import { plans, vacancies } from '@/lib/content'
import { applyPath, site } from '@/lib/site'

const facts = [
  { value: String(vacancies), label: 'vacantes' },
  { value: String(plans.length), label: 'planes' },
  { value: `S/ ${Math.min(...plans.map((plan) => plan.price))}`, label: 'desde, al mes' },
]

export default function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-verde">
      <Container className="flex md:min-h-[calc(100svh-4rem)] flex-col justify-start py-12 md:justify-center">
        <p className="mb-4 w-fit -skew-x-6 bg-arena px-4 py-1 text-sm font-bold uppercase tracking-widest text-grafito">
          Postulantes PNP · {site.city}
        </p>
        <h1 className="max-w-3xl font-display text-7xl uppercase leading-[0.9] text-white sm:text-8xl lg:text-9xl">
          Fórjate como <span className="text-arena">líder</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-white">
          Asesoría personalizada y enseñanza de calidad, en el campo y en el aula. Nuestra meta:
          <strong className="text-arena"> que ingreses a la primera.</strong>
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link to={applyPath} className={buttonClass('arena', 'px-10 text-2xl')}>
            Postula ahora
          </Link>
          <Link to="/#programas" className={buttonClass('outlineLight')}>
            Ver programas
          </Link>
        </div>
        <ul className="mt-10 grid max-w-md grid-cols-3 gap-4">
          {facts.map((fact) => (
            <li key={fact.label} className="border-t-4 border-arena pt-2 text-white">
              <span className="block font-display text-4xl leading-none sm:text-5xl">
                {fact.value}
              </span>
              <span className="text-sm">{fact.label}</span>
            </li>
          ))}
        </ul>
      </Container>
      {/* Móvil: foto debajo del texto. Pantallas anchas: a la derecha, para leer el letrero. */}
      <div className="relative h-64 md:absolute md:inset-y-0 md:right-0 md:-z-10 md:h-auto md:w-3/5">
        <img
          src={portada}
          alt="Ingreso de la Escuela de Oficiales de la Policía Nacional del Perú"
          width="675"
          height="587"
          fetchPriority="high"
          className="h-full w-full object-cover object-[center_25%] saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-verde via-verde/20 to-transparent md:bg-gradient-to-r md:via-verde/30" />
      </div>
      <div className="stripes h-4" aria-hidden="true" />
    </section>
  )
}
