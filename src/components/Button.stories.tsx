import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconArrowRight, IconPlus, IconTrash } from '@tabler/icons-react'
import { Button } from './Button'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Botón con forma de píldora (esquinas totalmente redondeadas). La variante principal usa el color de marca de Órbita, `brand-400` (#F09978), con el texto en `brand-950` para que se lea bien.',
      },
    },
  },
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

/** La acción principal, en el color de marca (`brand-400`). Cambia sus opciones en el panel de abajo. */
export const Primary: Story = {}

/** Fondo blanco con borde gris cálido (`sand-300`), para acciones secundarias. */
export const Secondary: Story = { args: { variant: 'secondary' } }

/** Solo texto en color de marca (`brand-700`). Al pasar el ratón aparece un fondo muy suave (`brand-50`). */
export const Ghost: Story = { args: { variant: 'ghost' } }

/** Rojo de sistema (`red-600`), para acciones peligrosas como borrar. */
export const Danger: Story = { args: { variant: 'danger', icon: IconTrash, children: 'Borrar' } }

/** Los cuatro estilos, uno al lado de otro, todos con forma de píldora. */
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

/** Se ve más claro y no se puede pulsar. */
export const Desactivado: Story = { args: { disabled: true } }

/** Cómo se combinan los estilos en un caso real de Órbita. */
export const EnUsoReal: Story = {
  name: 'En uso real',
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button icon={IconPlus}>Añadir cita</Button>
      <Button variant="secondary">Ver calendario</Button>
      <Button variant="ghost">Cancelar</Button>
    </div>
  ),
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
}
