import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Título de la tarjeta. */
  title?: string
  /** Texto corto debajo del título. */
  description?: string
  /** Icono de Tabler opcional junto al título. */
  icon?: TablerIcon
  /** Zona inferior, separada por una línea. Pensada para botones. */
  footer?: ReactNode
  /** Contenido principal de la tarjeta. */
  children?: ReactNode
}

export function Card({ title, description, icon: Icon, footer, children, className = '', ...rest }: CardProps) {
  const hasHeader = Boolean(title || description || Icon)

  return (
    <div className={`flex flex-col overflow-hidden rounded-xl border border-sand-200 bg-white shadow-sm ${className}`} {...rest}>
      {(hasHeader || children) && (
        <div className="flex-1 space-y-3 p-5">
          {hasHeader && (
            <div className="flex items-start gap-3">
              {Icon && (
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon size={22} aria-hidden="true" />
                </span>
              )}
              <div className="min-w-0">
                {title && <h3 className="text-base font-semibold text-sand-900">{title}</h3>}
                {description && <p className="mt-0.5 text-sm text-sand-600">{description}</p>}
              </div>
            </div>
          )}
          {children && <div className="text-sm text-sand-700">{children}</div>}
        </div>
      )}
      {footer && (
        <div className="mt-auto flex flex-wrap items-center justify-end gap-2 border-t border-sand-200 bg-sand-50 px-5 py-3">
          {footer}
        </div>
      )}
    </div>
  )
}
