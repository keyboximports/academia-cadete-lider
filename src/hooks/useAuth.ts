import { createContext, useContext } from 'react'
import type { AuthService, AuthUser } from '@/lib/auth'

export interface AuthContextValue extends Pick<
  AuthService,
  'signIn' | 'signUp' | 'signOut' | 'updateProfile'
> {
  user: AuthUser | null
  loading: boolean
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de <AuthProvider>.')
  return context
}
