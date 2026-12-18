import { IconAlertCircle, type TablerIcon } from '@tabler/icons-react'
import { useId, type InputHTMLAttributes } from 'react'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Texto que aparece encima del campo. Obligatorio, para que siempre se sepa qué se pide. */
  label: string
  /** Texto de ayuda debajo del campo. */
  hint?: string
  /** Mensaje de error. Si lo hay, el campo se marca en rojo y el mensaje sustituye a la ayuda. */
  error?: string
  /** Icono de Tabler opcional dentro del campo, a la izquierda. */
  icon?: TablerIcon
}

export function Input({ label, hint, error, icon: Icon, id, className = '', ...rest }: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-message`
  const message = error ?? hint

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-sand-900">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sand-500"
          />
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={[
            'h-10 w-full rounded-lg bg-white px-3 text-sm text-sand-900 ring-1 ring-inset placeholder:text-sand-400',
            'focus:ring-2 focus:outline-none',
            'disabled:cursor-not-allowed disabled:bg-sand-50 disabled:text-sand-500',
            error ? 'ring-red-500 focus:ring-red-600' : 'ring-sand-300 focus:ring-brand-600',
            Icon ? 'pl-10' : '',
          ].join(' ')}
          {...rest}
        />
      </div>
      {message && (
        <p id={messageId} className={`flex items-center gap-1 text-sm ${error ? 'text-red-700' : 'text-sand-600'}`}>
          {error && <IconAlertCircle size={16} aria-hidden="true" className="shrink-0" />}
          {message}
        </p>
      )}
    </div>
  )
}
