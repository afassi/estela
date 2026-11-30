import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconMail, IconSearch } from '@tabler/icons-react'
import { Input } from './Input'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
  argTypes: { icon: { control: false } },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** El campo por defecto. Cambia sus opciones en el panel de abajo. */
export const Basico: Story = { name: 'Básico' }

export const ConIcono: Story = {
  name: 'Con icono',
  args: { label: 'Buscar medicamento', placeholder: 'Por ejemplo, ibuprofeno', icon: IconSearch },
}

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: {
    label: 'Correo electrónico',
    type: 'email',
    placeholder: 'nombre@ejemplo.com',
    icon: IconMail,
    hint: 'Te enviaremos aquí los recordatorios.',
  },
}

export const ConError: Story = {
  name: 'Con error',
  args: { label: 'Teléfono', defaultValue: '6000', error: 'El teléfono debe tener 9 cifras.' },
}

export const Desactivado: Story = { args: { disabled: true, defaultValue: 'Ana García' } }
