import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { facilities } from '@/lib/content'

export default function Facilities() {
  return (
    <section id="instalaciones" className="scroll-mt-16 py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Instalaciones"
            title="El campo de instrucción"
            description="Espacios pensados para entrenar al aire libre y estudiar sin distracciones."
          />
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {facilities.map((facility) => (
            <li key={facility.title}>
              <Reveal>
                <figure className="group relative overflow-hidden border-4 border-arena">
                  <img
                    src={facility.image}
                    alt={facility.alt}
                    loading="lazy"
                    width="600"
                    height="450"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <figcaption className="absolute bottom-0 left-0 bg-grafito px-4 py-1 font-display text-2xl uppercase text-white">
                    {facility.title}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
