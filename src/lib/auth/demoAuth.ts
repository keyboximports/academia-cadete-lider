/**
 * Autenticación SIMULADA con localStorage para probar la app sin backend.
 * No ofrece seguridad real: en producción configura Supabase.
 */
import type { AuthService, AuthUser } from './types'

interface StoredUser extends AuthUser {
  salt: string
  hash: string
}

interface Session {
  token: string
  userId: string
  expiresAt: number
}

const USERS_KEY = 'acl.demo.users'
const SESSION_KEY = 'acl.demo.session'
const SESSION_MS = 1000 * 60 * 60 * 24
const RECOVERY_KEY = 'acl.demo.recovery'
const RECOVERY_MS = 1000 * 60 * 15

const listeners = new Set<(user: AuthUser | null) => void>()

function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback
  } catch {
    return fallback
  }
}

const toHex = (bytes: ArrayBuffer | Uint8Array) =>
  Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('')

async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 100_000 },
    key,
    256,
  )
  return toHex(bits)
}

const publicUser = ({ id, name, email, phone }: StoredUser): AuthUser => ({
  id,
  name,
  email,
  phone,
})

function currentUser(): AuthUser | null {
  const session = read<Session | null>(SESSION_KEY, null)
  if (!session || session.expiresAt < Date.now()) return null
  const user = read<StoredUser[]>(USERS_KEY, []).find((item) => item.id === session.userId)
  return user ? publicUser(user) : null
}

function notify() {
  const user = currentUser()
  listeners.forEach((listener) => listener(user))
}

function startSession(userId: string) {
  const session: Session = {
    token: crypto.randomUUID(),
    userId,
    expiresAt: Date.now() + SESSION_MS,
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  notify()
}

function recoveryUserId(): string | null {
  try {
    const recovery = JSON.parse(sessionStorage.getItem(RECOVERY_KEY) ?? 'null')
    return recovery && recovery.expiresAt > Date.now() ? recovery.userId : null
  } catch {
    return null
  }
}

export const demoAuth: AuthService = {
  async getUser() {
    return currentUser()
  },

  onChange(callback) {
    listeners.add(callback)
    window.addEventListener('storage', notify)
    return () => {
      listeners.delete(callback)
      window.removeEventListener('storage', notify)
    }
  },

  async signIn(email, password) {
    const user = read<StoredUser[]>(USERS_KEY, []).find(
      (item) => item.email === email.toLowerCase(),
    )
    if (!user || (await hashPassword(password, user.salt)) !== user.hash) {
      throw new Error('Correo o contraseña incorrectos.')
    }
    startSession(user.id)
  },

  async signUp({ name, email, phone, password }) {
    const users = read<StoredUser[]>(USERS_KEY, [])
    const normalized = email.toLowerCase()
    if (users.some((item) => item.email === normalized)) {
      throw new Error('Ya existe una cuenta con ese correo.')
    }
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
    const user: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email: normalized,
      phone,
      salt,
      hash: await hashPassword(password, salt),
    }
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]))
    startSession(user.id)
    return { needsConfirmation: false }
  },

  async signOut() {
    localStorage.removeItem(SESSION_KEY)
    notify()
  },

  async requestPasswordReset(email) {
    const user = read<StoredUser[]>(USERS_KEY, []).find(
      (item) => item.email === email.toLowerCase(),
    )
    if (!user) return {}
    sessionStorage.setItem(
      RECOVERY_KEY,
      JSON.stringify({ userId: user.id, expiresAt: Date.now() + RECOVERY_MS }),
    )
    return { demoPath: '/nueva-contrasena' }
  },

  async canResetPassword() {
    return recoveryUserId() !== null
  },

  async updatePassword(password) {
    const userId = recoveryUserId()
    if (!userId) throw new Error('El enlace venció. Pide uno nuevo.')
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
    const hash = await hashPassword(password, salt)
    const users = read<StoredUser[]>(USERS_KEY, []).map((item) =>
      item.id === userId ? { ...item, salt, hash } : item,
    )
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    sessionStorage.removeItem(RECOVERY_KEY)
    startSession(userId)
  },

  async updateProfile({ name, phone }) {
    const current = currentUser()
    if (!current) throw new Error('Tu sesión expiró. Vuelve a iniciar sesión.')
    const users = read<StoredUser[]>(USERS_KEY, []).map((item) =>
      item.id === current.id ? { ...item, name, phone } : item,
    )
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    notify()
  },
}
