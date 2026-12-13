import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { TextField } from '@/components/ui/FormField'
import Notice from '@/components/ui/Notice'
import { useAuth } from '@/hooks/useAuth'
import { buttonClass } from '@/lib/button'
import { newPasswordSchema, type NewPasswordValues } from '@/lib/schemas'

export default function NewPasswordPage() {
  const { canResetPassword, updatePassword } = useAuth()
  const [status, setStatus] = useState<'checking' | 'ready' | 'invalid' | 'done'>('checking')
  const [failure, setFailure] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    mode: 'onTouched',
    defaultValues: { password: '', confirmPassword: '' },
  })

  useEffect(() => {
    let active = true
    canResetPassword()
      .then((allowed) => active && setStatus(allowed ? 'ready' : 'invalid'))
      .catch(() => active && setStatus('invalid'))
    return () => {
      active = false
    }
  }, [canResetPassword])

  const onSubmit = handleSubmit(async ({ password }) => {
    setFailure('')
    try {
      await updatePassword(password)
      setStatus('done')
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Ocurrió un error.')
    }
  })

  return (
    <>
      <h1 className="mb-4 font-display text-5xl uppercase text-verde">Nueva contraseña</h1>
      {status === 'checking' && <p role="status">Comprobando el enlace…</p>}
      {status === 'invalid' && (
        <div className="space-y-4">
          <Notice>El enlace no es válido o ya venció.</Notice>
          <Link to="/recuperar" className={buttonClass('primary', 'w-full')}>
            Pedir otro enlace
          </Link>
        </div>
      )}
      {status === 'done' && (
        <div aria-live="polite" className="space-y-4">
          <Notice>Tu contraseña se actualizó.</Notice>
          <Link to="/panel/perfil" className={buttonClass('primary', 'w-full')}>
            Ir a mi panel
          </Link>
        </div>
      )}
      {status === 'ready' && (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <TextField
            label="Contraseña nueva"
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
          <div aria-live="polite">{failure && <Notice>{failure}</Notice>}</div>
          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonClass('primary', 'w-full')}
          >
            {isSubmitting ? 'Guardando…' : 'Guardar contraseña'}
          </button>
        </form>
      )}
    </>
  )
}
