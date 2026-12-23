import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import SectionHeading from '@/components/ui/SectionHeading'
import { buttonClass } from '@/lib/button'
import { cn } from '@/lib/cn'
import { plans, vacancies } from '@/lib/content'
import { registrationOpen } from '@/lib/site'

export default function Pricing() {
  return (
    <section id="planes" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          title="Elige tu plan"
          description={`Solo ${vacancies} vacantes: enseñanza premium y personalizada desde el primer día.`}
        />
        <ul className="mt-12 grid items-stretch gap-6 md:grid-cols-3 md:gap-0 md:mb-12 md:mt-24">
          {plans.map((plan) => (
            <li key={plan.id} className={cn(plan.featured && 'md:z-10 md:-my-12')}>
              <article
                className={cn(
                  'flex h-full flex-col p-7 lg:p-10',
                  plan.featured
                    ? 'corte-galon on-dark bg-verde pt-20 text-white lg:pt-20'
                    : 'bg-arena/30 md:pt-12',
                )}
              >
                {plan.featured && <p className="mb-2 font-semibold text-arena">Recomendado</p>}
                <h3 className="font-display text-4xl uppercase leading-none">{plan.name}</h3>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                  <span className="whitespace-nowrap font-display text-7xl leading-none lg:text-8xl">
                    S/ {plan.price}
                  </span>
                  <span className="whitespace-nowrap">{plan.period}</span>
                </p>
                <ul className="my-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Icon
                        name="check"
                        className={cn(
                          'mt-1 h-4 w-4 shrink-0',
                          plan.featured ? 'text-arena' : 'text-verde',
                        )}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to={
                    registrationOpen
                      ? '/registro'
                      : { pathname: '/', search: `?plan=${plan.id}`, hash: '#contacto' }
                  }
                  className={buttonClass(plan.featured ? 'arena' : 'primary', 'min-h-14')}
                  aria-label={`Matricularme en ${plan.name}`}
                >
                  Matricularme
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
