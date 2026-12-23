import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
} from 'react'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

const control =
  'w-full border-2 bg-white px-3 py-3 text-base text-grafito transition-colors hover:border-verde focus:border-verde'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1 flex items-center gap-2 bg-arena px-2 py-1 text-sm font-semibold">
      <Icon name="alert" className="h-4 w-4 shrink-0" />
      {message}
    </p>
  )
}

interface FieldProps {
  label: string
  error?: string
}

export function TextField({
  label,
  error,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">
        {label}
      </label>
      <input
        {...props}
        id={id}
        className={cn(control, error ? 'border-grafito border-l-8' : 'border-grafito/60')}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}

export function TextArea({
  label,
  error,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { ref?: Ref<HTMLTextAreaElement> }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">
        {label}
      </label>
      <textarea
        rows={4}
        {...props}
        id={id}
        className={cn(control, error ? 'border-grafito border-l-8' : 'border-grafito/60')}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}

export function CheckboxField({
  label,
  error,
  ...props
}: Omit<FieldProps, 'label'> & { label: ReactNode } & InputHTMLAttributes<HTMLInputElement> & {
    ref?: Ref<HTMLInputElement>
  }) {
  const id = useId()
  return (
    <div>
      <label className="flex items-start gap-3 text-sm">
        <input
          {...props}
          type="checkbox"
          className="mt-0.5 h-5 w-5 shrink-0 accent-verde"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>{label}</span>
      </label>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}
