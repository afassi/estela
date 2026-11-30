import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconArrowRight, IconPlus, IconTrash } from '@tabler/icons-react'
import { Button } from './Button'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Guardar' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconPosition: { control: 'inline-radio', options: ['left', 'right'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** El botón por defecto. Cambia sus opciones en el panel de abajo. */
export const Primary: Story = {}

export const Secondary: Story = { args: { variant: 'secondary' } }

export const Ghost: Story = { args: { variant: 'ghost' } }

export const Danger: Story = { args: { variant: 'danger', icon: IconTrash, children: 'Borrar' } }

/** Los cuatro estilos, uno al lado de otro. */
export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger">Danger</Button>
    </div>
  ),
}

/** Pequeño (32 px), mediano (40 px) y grande (48 px). */
export const Tamaños: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
}

export const ConIcono: Story = { name: 'Con icono', args: { icon: IconPlus, children: 'Añadir cita' } }

export const IconoALaDerecha: Story = {
  name: 'Icono a la derecha',
  args: { variant: 'secondary', icon: IconArrowRight, iconPosition: 'right', children: 'Siguiente' },
}

export const Cargando: Story = { args: { loading: true, children: 'Guardando' } }

export const Desactivado: Story = { args: { disabled: true } }

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
}
