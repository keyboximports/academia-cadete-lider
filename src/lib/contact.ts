import type { ContactValues } from './schemas'
import { whatsappUrl } from './site'
import { getSupabase, isSupabaseConfigured } from './supabase'

export type ContactResult = { kind: 'sent' } | { kind: 'whatsapp'; url: string } | { kind: 'demo' }

export async function submitContact(values: ContactValues): Promise<ContactResult> {
  const { name, email, phone, message } = values

  if (isSupabaseConfigured) {
    const supabase = await getSupabase()
    const { error } = await supabase
      .from('contact_messages')
      .insert({ name, email, phone, message })
    if (error) {
      throw new Error(
        error.message.includes('rate_limit')
          ? 'Recibimos demasiados mensajes seguidos. Inténtalo más tarde.'
          : 'No pudimos enviar tu mensaje. Inténtalo otra vez.',
      )
    }
    return { kind: 'sent' }
  }

  const url = whatsappUrl(`Hola, soy ${name} (${phone}, ${email}). ${message}`)
  return url ? { kind: 'whatsapp', url } : { kind: 'demo' }
}
