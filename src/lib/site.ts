import type { NavItem } from '@/types'

/** Datos institucionales. Completa los campos vacíos antes de publicar. */
export const site = {
  name: 'Academia Cadete Líder',
  city: 'Trujillo, La Libertad',
  address: '', // Ej.: 'Av. ... 123, Trujillo'
  email: '', // Ej.: 'informes@tudominio.pe'
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '',
  legalName: '', // Razón social
  ruc: '',
  social: [
    { label: 'Facebook', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'TikTok', url: '' },
  ],
}

/**
 * Cambia a true cuando Supabase tenga un correo (SMTP) propio. Antes de eso el registro
 * público no puede enviar la confirmación, así que las postulaciones van al formulario.
 */
export const registrationOpen = false

export const applyPath = registrationOpen ? '/registro' : '/#contacto'

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  site.address || 'Trujillo, La Libertad, Perú',
)}&output=embed`

export function whatsappUrl(message: string): string | null {
  if (!site.whatsapp) return null
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export const navItems: NavItem[] = [
  { label: 'La academia', to: '/#academia' },
  { label: 'Programas', to: '/#programas' },
  { label: 'Instalaciones', to: '/#instalaciones' },
  { label: 'Planes', to: '/#planes' },
  { label: 'Contacto', to: '/#contacto' },
]
