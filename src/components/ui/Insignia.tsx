import portada from '@/assets/portada.jpg'
import { cn } from '@/lib/cn'

export default function Insignia({ className }: { className?: string }) {
  return (
    <div className={cn('insignia', className)}>
      <div className="insignia-foto duotono">
        <img
          src={portada}
          alt="Ingreso de la Escuela de Oficiales de la Policía Nacional del Perú"
          width="675"
          height="587"
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="insignia-cinta" aria-hidden="true" />
    </div>
  )
}
