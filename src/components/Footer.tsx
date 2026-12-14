import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import { navItems, site } from '@/lib/site'

const pending = 'Por completar'
// Secciones que se muestran en el menú superior pero no en el pie.
const hiddenInFooter = ['/#academia', '/#resultados']
const footerItems = navItems.filter((item) => !hiddenInFooter.includes(item.to))

export default function Footer() {
  return (
    <footer className="on-dark border-t-8 border-arena bg-grafito text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl uppercase">{site.name}</p>
          <p className="mt-2 text-sm">
            Preparación física y académica para postulantes a la PNP. {site.city}.
          </p>
          <ul
            className="mt-4 flex flex-wrap gap-4 text-sm font-semibold"
            aria-label="Redes sociales"
          >
            {site.social.map(({ label, url }) => (
              <li key={label}>
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer" className="hover:text-arena">
                    {label}
                  </a>
                ) : (
                  <span className="text-arena">{label} (pronto)</span>
                )}
              </li>
            ))}
          </ul>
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
          <p className="font-display text-2xl uppercase text-arena">Datos legales</p>
          <dl className="mt-2 space-y-1">
            <div>
              <dt className="inline font-semibold">Razón social: </dt>
              <dd className="inline">{site.legalName || pending}</dd>
            </div>
            <div>
              <dt className="inline font-semibold">RUC: </dt>
              <dd className="inline">{site.ruc || pending}</dd>
            </div>
          </dl>
          <Link to="/legal" className="mt-3 inline-block underline hover:text-arena">
            Privacidad y términos
          </Link>
        </div>
      </Container>
      <Container className="border-t border-arena/40 py-4 text-xs">
        <p>
          © {new Date().getFullYear()} {site.name}. Academia privada de preparación; no pertenece ni
          representa a la Policía Nacional del Perú.
        </p>
      </Container>
    </footer>
  )
}
