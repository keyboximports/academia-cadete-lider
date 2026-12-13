import { z } from 'zod'

const name = z
  .string()
  .trim()
  .min(3, 'Escribe tu nombre completo.')
  .max(80, 'Máximo 80 caracteres.')
const email = z.string().trim().max(120).pipe(z.email('Escribe un correo válido.'))
const phone = z
  .string()
  .trim()
  .regex(/^(\+?51\s?)?9\d{2}\s?\d{3}\s?\d{3}$/, 'Celular de 9 dígitos que empiece con 9.')

const newPassword = z
  .string()
  .min(8, 'Mínimo 8 caracteres.')
  .max(72, 'Máximo 72 caracteres.')
  .regex(/[A-Za-z]/, 'Incluye al menos una letra.')
  .regex(/\d/, 'Incluye al menos un número.')

export const contactSchema = z.object({
  name,
  email,
  phone,
  message: z
    .string()
    .trim()
    .min(10, 'Cuéntanos un poco más (mínimo 10 caracteres).')
    .max(800, 'Máximo 800 caracteres.'),
  consent: z.boolean().refine(Boolean, 'Debes aceptar el tratamiento de tus datos.'),
})

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Escribe tu contraseña.'),
})

export const registerSchema = z
  .object({
    name,
    email,
    phone,
    password: newPassword,
    confirmPassword: z.string().min(1, 'Repite tu contraseña.'),
    consent: z.boolean().refine(Boolean, 'Debes aceptar la política de privacidad.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Las contraseñas no coinciden.',
  })

export const recoverSchema = z.object({ email })

export const newPasswordSchema = z
  .object({ password: newPassword, confirmPassword: z.string().min(1, 'Repite tu contraseña.') })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Las contraseñas no coinciden.',
  })

export type RecoverValues = z.infer<typeof recoverSchema>
export type NewPasswordValues = z.infer<typeof newPasswordSchema>

export const profileSchema = z.object({ name, phone })

export type ProfileValues = z.infer<typeof profileSchema>
export type ContactValues = z.infer<typeof contactSchema>
export type LoginValues = z.infer<typeof loginSchema>
export type RegisterValues = z.infer<typeof registerSchema>
