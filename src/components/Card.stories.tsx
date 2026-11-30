import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendar, IconCheck, IconClock, IconPill } from '@tabler/icons-react'
import { Badge } from './Badge'
import { Button } from './Button'
import { Card } from './Card'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: { icon: { control: false }, footer: { control: false }, children: { control: false } },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

/** Solo título y descripción. */
export const Basica: Story = {
  name: 'Básica',
  args: { title: 'Análisis de sangre', description: 'Resultados de octubre' },
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { icon: IconCalendar, title: 'Revisión dental', description: 'Jueves 4 de diciembre, 10:30' },
}

export const ConContenido: Story = {
  name: 'Con contenido',
  args: {
    title: 'Análisis de sangre',
    description: 'Resultados de octubre',
    children: (
      <Badge tone="success" size="sm" icon={IconCheck}>
        Todo en orden
      </Badge>
    ),
  },
}

/** Con una zona abajo para botones. */
export const ConPie: Story = {
  name: 'Con pie',
  args: {
    icon: IconPill,
    title: 'Ibuprofeno 600 mg',
    description: '1 comprimido cada 8 horas',
    children: (
      <Badge tone="warning" size="sm" icon={IconClock}>
        Próxima toma: 16:00
      </Badge>
    ),
    footer: (
      <>
        <Button size="sm" variant="ghost">
          Saltar
        </Button>
        <Button size="sm" icon={IconCheck}>
          Marcar como tomada
        </Button>
      </>
    ),
  },
}
