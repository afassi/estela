import { IconLoader2, type TablerIcon } from '@tabler/icons-react'
import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Estilo del botón. Por defecto, `primary`.
   * - `primary`: color de marca (brand-400, #F09978), para la acción principal.
   * - `secondary`: fondo blanco con borde, para acciones secundarias.
   * - `ghost`: solo texto en color de marca, para acciones de poco peso.
   * - `danger`: rojo, para acciones peligrosas como borrar.
   */
  variant?: ButtonVariant
  /** Tamaño del botón. Por defecto, `md`. */
  size?: ButtonSize
  /** Icono de Tabler opcional, por ejemplo `IconPlus`. */
  icon?: TablerIcon
  /** Lado en el que va el icono. Por defecto, `left`. */
  iconPosition?: 'left' | 'right'
  /** Muestra un indicador de carga y desactiva el botón. */
  loading?: boolean
  /** Ocupa todo el ancho disponible. */
  fullWidth?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-400 text-brand-950 hover:bg-brand-500 active:bg-brand-500',
  secondary: 'bg-white text-sand-900 ring-1 ring-sand-300 ring-inset hover:bg-sand-50 active:bg-sand-100',
  ghost: 'bg-transparent text-brand-700 hover:bg-brand-50 active:bg-brand-100',
  danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3.5 text-sm',
  md: 'h-10 gap-2 px-5 text-sm',
  lg: 'h-12 gap-2 px-6 text-base',
}

const iconSizes: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 }

export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const iconSize = iconSizes[size]
  const leadingIcon = loading ? (
    <IconLoader2 size={iconSize} className="animate-spin" aria-hidden="true" />
  ) : Icon && iconPosition === 'left' ? (
    <Icon size={iconSize} aria-hidden="true" />
  ) : null
  const trailingIcon = !loading && Icon && iconPosition === 'right' ? <Icon size={iconSize} aria-hidden="true" /> : null

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        'inline-flex items-center justify-center rounded-full font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  )
}
