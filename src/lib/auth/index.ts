import { isSupabaseConfigured } from '@/lib/supabase'
import { demoAuth } from './demoAuth'
import { supabaseAuth } from './supabaseAuth'
import type { AuthService } from './types'

export const isDemoAuth = !isSupabaseConfigured
export const authService: AuthService = isDemoAuth ? demoAuth : supabaseAuth
export type { AuthService, AuthUser, SignUpData } from './types'
