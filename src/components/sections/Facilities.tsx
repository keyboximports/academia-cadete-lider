import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { facilities } from '@/lib/content'

export default function Facilities() {
  return (
    <section id="instalaciones" className="on-dark bg-verde py-20 text-white lg:py-28">
      <Container>
        <SectionHeading
          onDark
          title="El campo de instrucción"
          description="Espacios pensados para entrenar al aire libre y estudiar sin distracciones."
        />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {facilities.map((facility) => (
            <li key={facility.title}>
              <figure className="group">
                <div className="overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.alt}
                    loading="lazy"
                    width="600"
                    height="800"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                  />
                </div>
                <figcaption className="mt-3 font-display text-2xl uppercase leading-none sm:text-3xl">
                  {facility.title}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
