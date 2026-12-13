import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router-dom'
import { CheckboxField, TextField } from '@/components/ui/FormField'
import Honeypot from '@/components/ui/Honeypot'
import Notice from '@/components/ui/Notice'
import { useAuth } from '@/hooks/useAuth'
import { SPAM_MESSAGE, useSpamGuard } from '@/hooks/useSpamGuard'
import { buttonClass } from '@/lib/button'
import { registerSchema, type RegisterValues } from '@/lib/schemas'

export default function RegisterPage() {
  const { signUp } = useAuth()
  const { state } = useLocation()
  const [failure, setFailure] = useState('')
  const { trapRef, looksAutomated } = useSpamGuard()
  const [confirmEmail, setConfirmEmail] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      consent: false,
    },
  })

  const onSubmit = handleSubmit(async ({ name, email, phone, password }) => {
    setFailure('')
    if (looksAutomated()) return setFailure(SPAM_MESSAGE)
    try {
      const { needsConfirmation } = await signUp({ name, email, phone, password })
      if (needsConfirmation) setConfirmEmail(email)
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Ocurrió un error.')
    }
  })

  if (confirmEmail) {
    return (
      <>
        <h1 className="mb-4 font-display text-5xl uppercase text-verde">Revisa tu correo</h1>
        <p>
          Enviamos un enlace de confirmación a <strong>{confirmEmail}</strong>. Ábrelo para activar
          tu cuenta.
        </p>
      </>
    )
  }

  return (
    <>
      <h1 className="mb-6 font-display text-5xl uppercase text-verde">Registrarse</h1>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <TextField
          label="Nombre completo"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          label="Correo"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          label="Celular"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <TextField
          label="Contraseña"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password', { deps: 'confirmPassword' })}
        />
        <TextField
          label="Repetir contraseña"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <Honeypot ref={trapRef} />
        <CheckboxField
          label={
            <>
              Acepto la{' '}
              <Link to="/legal" target="_blank" className="font-bold text-verde underline">
                política de privacidad
              </Link>
              .
            </>
          }
          error={errors.consent?.message}
          {...register('consent')}
        />
        <div aria-live="polite">{failure && <Notice>{failure}</Notice>}</div>
        <button type="submit" disabled={isSubmitting} className={buttonClass('primary', 'w-full')}>
          {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>
      <p className="mt-6 text-sm">
        ¿Ya tienes cuenta?{' '}
        <Link to="/ingresar" state={state} className="font-bold text-verde underline">
          Inicia sesión
        </Link>
      </p>
    </>
  )
}
