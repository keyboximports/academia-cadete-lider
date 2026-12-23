import Icon from '@/components/ui/Icon'
import { whatsappUrl } from '@/lib/site'

export default function WhatsAppButton() {
  const url = whatsappUrl('Hola, quiero información sobre la matrícula.')
  if (!url) return null

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="on-dark fixed bottom-24 right-4 z-30 rounded-full border-2 border-arena bg-verde p-3.5 text-white transition-transform hover:scale-110 motion-reduce:transform-none md:bottom-20 md:right-6"
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  )
}
