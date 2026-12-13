import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { TextField } from '@/components/ui/FormField'
import Notice from '@/components/ui/Notice'
import { useAuth } from '@/hooks/useAuth'
import { buttonClass } from '@/lib/button'
import { profileSchema, type ProfileValues } from '@/lib/schemas'

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const [status, setStatus] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    mode: 'onTouched',
    defaultValues: { name: user?.name ?? '', phone: user?.phone ?? '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    setStatus('')
    try {
      await updateProfile(values)
      setStatus('Perfil actualizado.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Ocurrió un error.')
    }
  })

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 font-display text-5xl uppercase text-verde">Mi perfil</h1>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <TextField label="Nombre completo" error={errors.name?.message} {...register('name')} />
        <TextField label="Correo (no editable)" value={user?.email ?? ''} readOnly />
        <TextField
          label="Celular"
          type="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <div aria-live="polite">{status && <Notice>{status}</Notice>}</div>
        <button type="submit" disabled={isSubmitting} className={buttonClass()}>
          Guardar cambios
        </button>
      </form>
    </div>
  )
}
