export interface AuthUser {
  id: string
  name: string
  email: string
  phone: string
}

export interface SignUpData {
  name: string
  email: string
  phone: string
  password: string
}

export interface AuthService {
  getUser(): Promise<AuthUser | null>
  onChange(callback: (user: AuthUser | null) => void): () => void
  signIn(email: string, password: string): Promise<void>
  /** `needsConfirmation` es true cuando hay que confirmar el correo antes de entrar. */
  signUp(data: SignUpData): Promise<{ needsConfirmation: boolean }>
  signOut(): Promise<void>
  updateProfile(data: Pick<AuthUser, 'name' | 'phone'>): Promise<void>
}
