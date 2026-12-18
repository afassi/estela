import {
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconMail,
  IconPlus,
  IconSearch,
  IconTrash,
  IconChartBar,
  IconHeartbeat,
  IconMessageCircle,
  IconMicrophone,
  IconNotes,
  IconPill,
  IconStethoscope,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { Badge, Button, Card, Input } from '../components'

// Valores por defecto de Tailwind CSS v4. No son los de Estela DS.

const colors = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan',
  'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
  'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive', 'mist', 'taupe',
]

const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

const spacing = [
  '0', 'px', '0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4', '5', '6', '7', '8', '9', '10',
  '11', '12', '14', '16', '20', '24', '28', '32', '36', '40', '44', '48', '52', '56', '60',
  '64', '72', '80', '96',
]

const radii = [
  { name: 'none', px: '0' },
  { name: 'xs', px: '2' },
  { name: 'sm', px: '4' },
  { name: 'md', px: '6' },
  { name: 'lg', px: '8' },
  { name: 'xl', px: '12' },
  { name: '2xl', px: '16' },
  { name: '3xl', px: '24' },
  { name: '4xl', px: '32' },
  { name: 'full', px: '∞' },
]

const textSizes = [
  { name: 'xs', px: '12' },
  { name: 'sm', px: '14' },
  { name: 'base', px: '16' },
  { name: 'lg', px: '18' },
  { name: 'xl', px: '20' },
  { name: '2xl', px: '24' },
  { name: '3xl', px: '30' },
  { name: '4xl', px: '36' },
  { name: '5xl', px: '48' },
  { name: '6xl', px: '60' },
  { name: '7xl', px: '72' },
  { name: '8xl', px: '96' },
  { name: '9xl', px: '128' },
]

const icons = [
  { name: 'IconPill', Icon: IconPill },
  { name: 'IconCalendar', Icon: IconCalendar },
  { name: 'IconStethoscope', Icon: IconStethoscope },
  { name: 'IconHeartbeat', Icon: IconHeartbeat },
  { name: 'IconMicrophone', Icon: IconMicrophone },
  { name: 'IconNotes', Icon: IconNotes },
  { name: 'IconMessageCircle', Icon: IconMessageCircle },
  { name: 'IconChartBar', Icon: IconChartBar },
]

// Permite partir el nombre de un icono solo entre palabras: IconMessage·Circle
function breakAtWords(name: string) {
  return name.split(/(?=[A-Z])/).flatMap((part, i) => (i === 0 ? [part] : [<wbr key={i} />, part]))
}

function spacingPx(step: string) {
  if (step === 'px') return '1px'
  return `${Number(step) * 4}px`
}

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-gray-600">{description}</p>
      </div>
      {children}
    </section>
  )
}

function TailwindPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-14 px-4 py-10 text-gray-900 sm:px-8">
      <header>
        <h1 className="text-4xl font-bold">Tailwind</h1>
        <p className="mt-2 max-w-2xl text-gray-600">
          Valores que trae Tailwind CSS por defecto. Todavía no son los de Estela DS: son el
          punto de partida sobre el que definiremos los nuestros.
        </p>
      </header>

      <Section
        title="Componentes"
        description="Primera versión de Button, Input, Card y Badge. Usan las paletas de Estela DS: brand (color de marca, #F09978) y sand (grises cálidos). Los colores de información, éxito, aviso y error son los de Tailwind."
      >
        <div className="space-y-10">
          <div className="space-y-3">
            <h3 className="font-mono text-sm text-gray-500">Button</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger" icon={IconTrash}>
                Danger
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" icon={IconPlus}>
                Pequeño
              </Button>
              <Button size="md" icon={IconPlus}>
                Mediano
              </Button>
              <Button size="lg" icon={IconPlus}>
                Grande
              </Button>
              <Button variant="secondary" icon={IconArrowRight} iconPosition="right">
                Siguiente
              </Button>
              <Button loading>Guardando</Button>
              <Button disabled>Desactivado</Button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-sm text-gray-500">Input</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <Input label="Nombre" placeholder="Escribe tu nombre" />
              <Input label="Buscar medicamento" placeholder="Por ejemplo, ibuprofeno" icon={IconSearch} />
              <Input label="Correo electrónico" type="email" icon={IconMail} hint="Te enviaremos aquí los recordatorios." />
              <Input label="Teléfono" defaultValue="6000" error="El teléfono debe tener 9 cifras." />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-sm text-gray-500">Badge</h3>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Neutral</Badge>
              <Badge tone="info">Info</Badge>
              <Badge tone="success" icon={IconCheck}>
                Hecho
              </Badge>
              <Badge tone="warning" icon={IconClock}>
                Pendiente
              </Badge>
              <Badge tone="danger">Caducada</Badge>
              <Badge tone="info" size="sm">
                Pequeño
              </Badge>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-sm text-gray-500">Card</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Card
                icon={IconPill}
                title="Ibuprofeno 600 mg"
                description="1 comprimido cada 8 horas"
                footer={
                  <Button size="sm" icon={IconCheck}>
                    Marcar como tomada
                  </Button>
                }
              >
                <Badge tone="warning" size="sm" icon={IconClock}>
                  Próxima toma: 16:00
                </Badge>
              </Card>
              <Card
                icon={IconCalendar}
                title="Revisión dental"
                description="Jueves 4 de diciembre, 10:30"
                footer={
                  <>
                    <Button size="sm" variant="ghost">
                      Cambiar
                    </Button>
                    <Button size="sm" variant="secondary">
                      Ver detalles
                    </Button>
                  </>
                }
              />
              <Card title="Análisis de sangre" description="Resultados de octubre">
                <Badge tone="success" size="sm" icon={IconCheck}>
                  Todo en orden
                </Badge>
              </Card>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Color" description="Cada color tiene 11 tonos, del 50 (el más claro) al 950 (el más oscuro).">
        <div className="overflow-x-auto">
          <div className="min-w-[44rem] space-y-2">
            <div className="grid grid-cols-[6rem_repeat(11,minmax(0,1fr))] gap-1 text-center text-xs text-gray-500">
              <span />
              {shades.map((shade) => (
                <span key={shade}>{shade}</span>
              ))}
            </div>
            {colors.map((color) => (
              <div key={color} className="grid grid-cols-[6rem_repeat(11,minmax(0,1fr))] items-center gap-1">
                <span className="text-sm font-medium">{color}</span>
                {shades.map((shade) => (
                  <div
                    key={shade}
                    className={`bg-${color}-${shade} h-10 rounded-md ring-1 ring-black/5 ring-inset`}
                    title={`${color}-${shade}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        title="Espaciado"
        description="Se usa para márgenes, rellenos, separaciones y tamaños. Cada paso vale 4 px (0,25 rem)."
      >
        <div className="space-y-2">
          {spacing.map((step) => (
            <div key={step} className="flex items-center gap-4">
              <span className="w-10 shrink-0 text-right font-mono text-sm">{step}</span>
              <span className="w-14 shrink-0 font-mono text-xs text-gray-500">{spacingPx(step)}</span>
              <div className={`w-${step} h-4 rounded-sm bg-indigo-500`} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radios" description="Lo redondeadas que son las esquinas.">
        <div className="flex flex-wrap gap-6">
          {radii.map(({ name, px }) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <div className={`rounded-${name} size-20 border-2 border-indigo-500 bg-indigo-100`} />
              <span className="font-mono text-sm">{name}</span>
              <span className="font-mono text-xs text-gray-500">{px === '∞' ? 'círculo' : `${px}px`}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tamaños de texto" description="De más pequeño a más grande.">
        <div className="space-y-4">
          {textSizes.map(({ name, px }) => (
            <div key={name} className="flex items-baseline gap-4 border-b border-gray-100 pb-3">
              <span className="w-12 shrink-0 font-mono text-sm">{name}</span>
              <span className="w-14 shrink-0 font-mono text-xs text-gray-500">{px}px</span>
              <span className={`text-${name} truncate leading-none`}>Órbita</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Iconos" description="Algunos iconos de Tabler Icons.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {icons.map(({ name, Icon }) => (
            <div key={name} className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 p-4">
              <Icon size={32} stroke={1.5} aria-hidden="true" />
              <span className="text-center font-mono text-xs">{breakAtWords(name)}</span>
            </div>
          ))}
        </div>
      </Section>
    </main>
  )
}

export default TailwindPage
