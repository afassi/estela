import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes } from 'react'

type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Color según el significado. Por defecto, `neutral`. */
  tone?: BadgeTone
  /** Tamaño de la etiqueta. Por defecto, `md`. */
  size?: BadgeSize
  /** Icono de Tabler opcional, a la izquierda del texto. */
  icon?: TablerIcon
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-gray-100 text-gray-700 ring-gray-200',
  info: 'bg-sky-50 text-sky-800 ring-sky-200',
  success: 'bg-green-50 text-green-800 ring-green-200',
  warning: 'bg-amber-50 text-amber-800 ring-amber-200',
  danger: 'bg-red-50 text-red-800 ring-red-200',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'gap-1 px-2 py-0.5 text-xs',
  md: 'gap-1.5 px-2.5 py-1 text-sm',
}

export function Badge({ tone = 'neutral', size = 'md', icon: Icon, className = '', children, ...rest }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ring-1 ring-inset ${toneClasses[tone]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {Icon && <Icon size={size === 'sm' ? 12 : 14} aria-hidden="true" className="shrink-0" />}
      {children}
    </span>
  )
}
