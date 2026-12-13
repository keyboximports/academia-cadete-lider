import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { TextField } from '@/components/ui/FormField'
import Honeypot from '@/components/ui/Honeypot'
import Notice from '@/components/ui/Notice'
import { useAuth } from '@/hooks/useAuth'
import { SPAM_MESSAGE, useSpamGuard } from '@/hooks/useSpamGuard'
import { isDemoAuth } from '@/lib/auth'
import { buttonClass } from '@/lib/button'
import { recoverSchema, type RecoverValues } from '@/lib/schemas'

export default function RecoverPage() {
  const { requestPasswordReset } = useAuth()
  const { trapRef, looksAutomated } = useSpamGuard()
  const [failure, setFailure] = useState('')
  const [result, setResult] = useState<{ demoPath?: string } | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RecoverValues>({
    resolver: zodResolver(recoverSchema),
    mode: 'onTouched',
    defaultValues: { email: '' },
  })

  const onSubmit = handleSubmit(async ({ email }) => {
    setFailure('')
    if (looksAutomated()) return setFailure(SPAM_MESSAGE)
    try {
      setResult(await requestPasswordReset(email))
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Ocurrió un error.')
    }
  })

  return (
    <>
      <h1 className="mb-4 font-display text-5xl uppercase text-verde">Recuperar contraseña</h1>
      {result ? (
        <div aria-live="polite" className="space-y-4">
          {isDemoAuth ? (
            <>
              <Notice>
                En modo demostración no se envían correos.{' '}
                {!result.demoPath && 'No hay una cuenta con ese correo en este navegador.'}
              </Notice>
              {result.demoPath && (
                <Link to={result.demoPath} className={buttonClass('primary', 'w-full')}>
                  Abrir enlace de prueba
                </Link>
              )}
            </>
          ) : (
            <p>
              Si existe una cuenta con ese correo, te llegará un enlace para crear una contraseña
              nueva. Revisa también la carpeta de spam.
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <p>Escribe el correo de tu cuenta y te enviaremos un enlace.</p>
          <TextField
            label="Correo"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Honeypot ref={trapRef} />
          <div aria-live="polite">{failure && <Notice>{failure}</Notice>}</div>
          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonClass('primary', 'w-full')}
          >
            {isSubmitting ? 'Enviando…' : 'Enviar enlace'}
          </button>
        </form>
      )}
      <p className="mt-6 text-sm">
        <Link to="/ingresar" className="font-bold text-verde underline">
          Volver a iniciar sesión
        </Link>
      </p>
    </>
  )
}
