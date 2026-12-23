import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { buttonClass } from '@/lib/button'
import { cn } from '@/lib/cn'
import { plans, vacancies } from '@/lib/content'
import { registrationOpen } from '@/lib/site'

export default function Pricing() {
  return (
    <section id="planes" className="on-dark scroll-mt-16 bg-grafito py-20">
      <Container>
        <Reveal>
          <SectionHeading
            onDark
            eyebrow="Planes y matrícula"
            title="Elige tu plan"
            description={`Solo ${vacancies} vacantes: enseñanza premium y personalizada desde el primer día.`}
          />
        </Reveal>
        <ul className="grid items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.id}>
              <Reveal className="h-full">
                <article
                  className={cn(
                    'flex h-full flex-col border-4 p-6',
                    plan.featured ? 'border-arena bg-verde text-white' : 'border-arena bg-white',
                  )}
                >
                  {plan.featured && (
                    <p className="mb-3 w-fit bg-arena px-3 py-1 text-xs font-bold uppercase tracking-widest text-grafito">
                      Recomendado
                    </p>
                  )}
                  <h3 className="font-display text-4xl uppercase">{plan.name}</h3>
                  <p className="mt-2">
                    <span className="font-display text-6xl">S/ {plan.price}</span> {plan.period}
                  </p>
                  <ul className="my-6 flex-1 space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <Icon name="check" className="mt-1 h-4 w-4 shrink-0" />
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
                    className={buttonClass(plan.featured ? 'arena' : 'primary')}
                    aria-label={`Matricularme en ${plan.name}`}
                  >
                    Matricularme
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
