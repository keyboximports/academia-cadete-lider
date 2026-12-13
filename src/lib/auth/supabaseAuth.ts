import type { AuthError, User } from '@supabase/supabase-js'
import { getSupabase } from '@/lib/supabase'
import type { AuthService, AuthUser } from './types'

const messages: Record<string, string> = {
  invalid_credentials: 'Correo o contraseña incorrectos.',
  email_not_confirmed: 'Confirma tu correo antes de iniciar sesión.',
  user_already_exists: 'Ya existe una cuenta con ese correo.',
  same_password: 'La contraseña nueva debe ser distinta de la anterior.',
  weak_password: 'La contraseña es demasiado débil.',
  over_email_send_rate_limit: 'Demasiados intentos. Espera unos minutos.',
}

const toError = (error: AuthError) =>
  new Error(messages[error.code ?? ''] ?? 'No pudimos completar la operación. Inténtalo otra vez.')

const toUser = (user: User | undefined | null): AuthUser | null =>
  user
    ? {
        id: user.id,
        email: user.email ?? '',
        name: String(user.user_metadata.name ?? ''),
        phone: String(user.user_metadata.phone ?? ''),
      }
    : null

export const supabaseAuth: AuthService = {
  async getUser() {
    const supabase = await getSupabase()
    const { data } = await supabase.auth.getSession()
    return toUser(data.session?.user)
  },

  onChange(callback) {
    let cancelled = false
    let unsubscribe = () => {}
    void getSupabase().then((supabase) => {
      if (cancelled) return
      const { data } = supabase.auth.onAuthStateChange((_event, session) =>
        callback(toUser(session?.user)),
      )
      unsubscribe = () => data.subscription.unsubscribe()
    })
    return () => {
      cancelled = true
      unsubscribe()
    }
  },

  async signIn(email, password) {
    const supabase = await getSupabase()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw toError(error)
  },

  async signUp({ name, email, phone, password }) {
    const supabase = await getSupabase()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, phone },
        emailRedirectTo: `${window.location.origin}/panel/perfil`,
      },
    })
    if (error) throw toError(error)
    return { needsConfirmation: !data.session }
  },

  async signOut() {
    const supabase = await getSupabase()
    const { error } = await supabase.auth.signOut()
    if (error) throw toError(error)
  },

  async requestPasswordReset(email) {
    const supabase = await getSupabase()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/nueva-contrasena`,
    })
    if (error) throw toError(error)
    return {}
  },

  async canResetPassword() {
    // El enlace del correo abre una sesión temporal al cargar la página.
    const supabase = await getSupabase()
    const { data } = await supabase.auth.getSession()
    return Boolean(data.session)
  },

  async updatePassword(password) {
    const supabase = await getSupabase()
    const { error } = await supabase.auth.updateUser({ password })
    if (error) throw toError(error)
  },

  async updateProfile({ name, phone }) {
    const supabase = await getSupabase()
    const { error } = await supabase.auth.updateUser({ data: { name, phone } })
    if (error) throw toError(error)
  },
}
