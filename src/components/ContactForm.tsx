import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { CheckboxField, TextArea, TextField } from '@/components/ui/FormField'
import Honeypot from '@/components/ui/Honeypot'
import Notice from '@/components/ui/Notice'
import { SPAM_MESSAGE, useSpamGuard } from '@/hooks/useSpamGuard'
import { buttonClass } from '@/lib/button'
import { submitContact, type ContactResult } from '@/lib/contact'
import { plans } from '@/lib/content'
import { contactSchema, type ContactValues } from '@/lib/schemas'
import { contactCooldownSeconds, markContactSent } from '@/lib/spam'

export default function ContactForm() {
  const [result, setResult] = useState<ContactResult | null>(null)
  const [failure, setFailure] = useState('')
  const { trapRef, looksAutomated } = useSpamGuard()
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', phone: '', message: '', consent: false },
  })

  // Al elegir un plan, el mensaje llega escrito (sin pisar lo que la persona ya redactó).
  const [params] = useSearchParams()
  const plan = plans.find((item) => item.id === params.get('plan'))
  useEffect(() => {
    if (!plan) return
    const current = getValues('message')
    if (current && !current.startsWith('Hola, quiero matricularme en el ')) return
    setValue('message', `Hola, quiero matricularme en el ${plan.name}.`)
  }, [plan, getValues, setValue])

  const onSubmit = handleSubmit(async (values) => {
    setFailure('')
    setResult(null)
    if (looksAutomated()) return setFailure(SPAM_MESSAGE)
    const wait = contactCooldownSeconds()
    if (wait) return setFailure(`Ya enviaste un mensaje. Espera ${wait} segundos.`)
    try {
      const outcome = await submitContact(values)
      setResult(outcome)
      if (outcome.kind !== 'whatsapp') markContactSent()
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
      <Honeypot ref={trapRef} />
      <CheckboxField
        label="Acepto que usen mis datos para responder esta consulta."
        error={errors.consent?.message}
        {...register('consent')}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className={buttonClass('primary', 'min-h-14 w-full')}
      >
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
