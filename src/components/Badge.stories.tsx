import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconAlertTriangle, IconCheck, IconClock, IconInfoCircle, IconX } from '@tabler/icons-react'
import { Badge } from './Badge'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Pendiente' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'info', 'success', 'warning', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** La etiqueta por defecto. Cambia sus opciones en el panel de abajo. */
export const Neutral: Story = {}

/** Los cinco colores, según su significado. */
export const Tonos: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} tone="neutral">Neutral</Badge>
      <Badge {...args} tone="info">Info</Badge>
      <Badge {...args} tone="success">Hecho</Badge>
      <Badge {...args} tone="warning">Pendiente</Badge>
      <Badge {...args} tone="danger">Caducada</Badge>
    </div>
  ),
}

export const Tamaños: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} size="sm">Pequeño</Badge>
      <Badge {...args} size="md">Mediano</Badge>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} tone="info" icon={IconInfoCircle}>Nuevo resultado</Badge>
      <Badge {...args} tone="success" icon={IconCheck}>Hecho</Badge>
      <Badge {...args} tone="warning" icon={IconClock}>Pendiente</Badge>
      <Badge {...args} tone="warning" icon={IconAlertTriangle}>Revisar</Badge>
      <Badge {...args} tone="danger" icon={IconX}>Cancelada</Badge>
    </div>
  ),
}
