import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { CheckboxField, TextArea, TextField } from '@/components/ui/FormField'
import Notice from '@/components/ui/Notice'
import { buttonClass } from '@/lib/button'
import { submitContact, type ContactResult } from '@/lib/contact'
import { contactSchema, type ContactValues } from '@/lib/schemas'

export default function ContactForm() {
  const [result, setResult] = useState<ContactResult | null>(null)
  const [failure, setFailure] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', phone: '', message: '', consent: false },
  })

  const onSubmit = handleSubmit(async (values) => {
    setFailure('')
    setResult(null)
    try {
      const outcome = await submitContact(values)
      setResult(outcome)
      if (outcome.kind === 'sent') reset()
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Ocurrió un error.')
    }
  })

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <TextField
        label="Nombre completo"
        autoComplete="name"
        error={errors.name?.message}
        {...register('name')}
      />
      <div className="grid gap-4 sm:grid-cols-2">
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
      </div>
      <TextArea label="Mensaje" error={errors.message?.message} {...register('message')} />
      <CheckboxField
        label="Acepto que usen mis datos para responder esta consulta."
        error={errors.consent?.message}
        {...register('consent')}
      />
      <button type="submit" disabled={isSubmitting} className={buttonClass('primary', 'w-full')}>
        {isSubmitting ? 'Enviando…' : 'Enviar consulta'}
      </button>
      <div aria-live="polite">
        {failure && <Notice>{failure}</Notice>}
        {result?.kind === 'sent' && <Notice>Mensaje recibido. Te contactaremos pronto.</Notice>}
        {result?.kind === 'demo' && (
          <Notice>
            Modo demostración: el mensaje <strong>no se envió</strong>. Configura Supabase o el
            número de WhatsApp.
          </Notice>
        )}
        {result?.kind === 'whatsapp' && (
          <a
            href={result.url}
            target="_blank"
            rel="noreferrer"
            className={buttonClass('outlineDark', 'w-full')}
          >
            Terminar de enviar por WhatsApp
          </a>
        )}
      </div>
    </form>
  )
}
