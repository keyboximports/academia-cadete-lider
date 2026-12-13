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
      className="fixed bottom-4 right-4 z-30 rounded-full border-2 border-arena bg-verde p-4 text-white transition-transform hover:scale-110"
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  )
}
