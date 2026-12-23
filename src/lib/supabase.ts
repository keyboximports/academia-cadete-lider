import type { SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(url && anonKey)

let client: Promise<SupabaseClient> | undefined
const waiting = new Set<(client: SupabaseClient) => void>()

/** Carga el SDK solo cuando hace falta. */
export function getSupabase(): Promise<SupabaseClient> {
  if (!url || !anonKey) return Promise.reject(new Error('Supabase no está configurado.'))
  client ??= import('@supabase/supabase-js').then(({ createClient }) => {
    const created = createClient(url, anonKey)
    waiting.forEach((callback) => callback(created))
    waiting.clear()
    return created
  })
  return client
}

/** Avisa cuando el SDK esté cargado, sin provocar su descarga. */
export function onSupabaseReady(callback: (client: SupabaseClient) => void): () => void {
  if (client) {
    let cancelled = false
    void client.then((ready) => !cancelled && callback(ready))
    return () => {
      cancelled = true
    }
  }
  waiting.add(callback)
  return () => waiting.delete(callback)
}

/** True si hay una sesión guardada o si la dirección trae datos de un enlace del correo. */
export function mayHaveSession(): boolean {
  const { hash, search } = window.location
  if (/access_token|error_code|type=/.test(hash) || /[?&](code|token_hash)=/.test(search)) {
    return true
  }
  try {
    return Object.keys(localStorage).some((key) => /^sb-.+-auth-token/.test(key))
  } catch {
    return false
  }
}
