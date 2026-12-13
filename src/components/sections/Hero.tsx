import { Link } from 'react-router-dom'
import hero from '@/assets/hero.svg'
import Container from '@/components/ui/Container'
import { buttonClass } from '@/lib/button'
import { site } from '@/lib/site'

export default function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-verde">
      {/* Para usar video o foto real, reemplaza esta imagen (ver README). */}
      <img
        src={hero}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-verde from-45% via-verde/85 to-verde/10 md:bg-gradient-to-r md:via-verde/80" />
      <Container className="flex min-h-[calc(100svh-4rem)] flex-col justify-start py-12 md:justify-center">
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
          <Link to="/registro" className={buttonClass('arena', 'px-10 text-2xl')}>
            Postula ahora
          </Link>
          <Link to="/#programas" className={buttonClass('outlineLight')}>
            Ver programas
          </Link>
        </div>
      </Container>
      <div className="stripes h-4" aria-hidden="true" />
    </section>
  )
}
