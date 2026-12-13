/**
 * Freno en el navegador contra bots simples y envíos repetidos.
 * No sustituye a los límites del servidor (ver supabase/schema.sql).
 */
const LAST_CONTACT_KEY = 'acl.contact.last'
const COOLDOWN_MS = 60_000

export const MIN_FILL_MS = 2000

export function contactCooldownSeconds(): number {
  const last = Number(localStorage.getItem(LAST_CONTACT_KEY) ?? 0)
  return Math.max(0, Math.ceil((last + COOLDOWN_MS - Date.now()) / 1000))
}

export function markContactSent(): void {
  localStorage.setItem(LAST_CONTACT_KEY, String(Date.now()))
}
