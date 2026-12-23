import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import { navItems, site } from '@/lib/site'

const social = site.social.filter((item) => item.url)
// Secciones que se muestran en el menú superior pero no en el pie.
const hiddenInFooter = ['/#academia']
const footerItems = navItems.filter((item) => !hiddenInFooter.includes(item.to))

export default function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-grafito text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl uppercase">{site.name}</p>
          <p className="mt-2 text-sm">
            Preparación física y académica para postulantes a la PNP. {site.city}.
          </p>
          {social.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-4 text-sm font-semibold" aria-label="Redes">
              {social.map(({ label, url }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noreferrer" className="hover:text-arena">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Pie de página">
          <p className="font-display text-2xl uppercase text-arena">Secciones</p>
          <ul className="mt-2 space-y-1 text-sm">
            {footerItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-arena">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-display text-2xl uppercase text-arena">Información legal</p>
          {(site.legalName || site.ruc) && (
            <p className="mt-2">
              {site.legalName} {site.ruc && `· RUC ${site.ruc}`}
            </p>
          )}
          <Link to="/legal" className="mt-3 inline-block underline hover:text-arena">
            Privacidad y términos
          </Link>
        </div>
      </Container>
      <Container className="py-4 text-xs">
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {site.name}. Academia privada de preparación; no pertenece ni
          representa a la Policía Nacional del Perú.
        </p>
      </Container>
      <p
        className="-mb-[3.5vw] mt-4 select-none whitespace-nowrap text-center font-display text-[21vw] uppercase leading-none text-verde"
        aria-hidden="true"
      >
        Cadete Líder
      </p>
    </footer>
  )
}
