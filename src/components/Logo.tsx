import { Link } from 'react-router-dom'
import { site } from '@/lib/site'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-white">
      <img src="/favicon.svg" alt="" className="h-10 w-10 ring-2 ring-arena" />
      <span className="font-display text-2xl uppercase leading-none tracking-wide">
        {site.name}
      </span>
    </Link>
  )
}
