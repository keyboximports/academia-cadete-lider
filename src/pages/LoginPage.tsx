import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router-dom'
import { TextField } from '@/components/ui/FormField'
import Notice from '@/components/ui/Notice'
import { useAuth } from '@/hooks/useAuth'
import { buttonClass } from '@/lib/button'
import { loginSchema, type LoginValues } from '@/lib/schemas'

export default function LoginPage() {
  const { signIn } = useAuth()
  const { state } = useLocation()
  const [failure, setFailure] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = handleSubmit(async ({ email, password }) => {
    setFailure('')
    try {
      await signIn(email, password)
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Ocurrió un error.')
    }
  })

  return (
    <>
      <h1 className="mb-6 font-display text-5xl uppercase text-verde">Iniciar sesión</h1>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <TextField
          label="Correo"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <p className="text-right text-sm">
          <Link to="/recuperar" className="font-bold text-verde underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </p>
        <div aria-live="polite">{failure && <Notice>{failure}</Notice>}</div>
        <button type="submit" disabled={isSubmitting} className={buttonClass('primary', 'w-full')}>
          {isSubmitting ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>
      <p className="mt-6 text-sm">
        ¿Aún no tienes cuenta?{' '}
        <Link to="/registro" state={state} className="font-bold text-verde underline">
          Regístrate
        </Link>
      </p>
    </>
  )
}
