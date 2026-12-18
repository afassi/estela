import { useSyncExternalStore, type ComponentType } from 'react'
import TailwindPage from './pages/Tailwind'

/*
  Índice de la app.

  Cada archivo de src/screens/ es una pantalla y aparece solo en el menú,
  con su propia dirección: src/screens/antes.tsx se abre en #/antes.
  Una pantalla puede exportar `title` para el nombre del menú; si no, se usa
  el nombre del archivo.
*/

type ScreenModule = { default: ComponentType; title?: string }

const screenModules = import.meta.glob<ScreenModule>('./screens/*.tsx', { eager: true })

const screens = Object.entries(screenModules)
  .map(([path, module]) => {
    const slug = path.replace('./screens/', '').replace('.tsx', '')
    return { slug, title: module.title ?? slug, Component: module.default }
  })
  .sort((a, b) => a.slug.localeCompare(b.slug))

const routes = [{ slug: 'tailwind', title: 'Tailwind', Component: TailwindPage }, ...screens]

function getRoute() {
  return window.location.hash.replace(/^#\/?/, '') || 'tailwind'
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function App() {
  const current = useSyncExternalStore(subscribe, getRoute)
  const route = routes.find((r) => r.slug === current)

  return (
    <div className="flex min-h-dvh flex-col bg-white text-sand-900">
      <nav aria-label="Pantallas" className="sticky top-0 z-10 border-b border-sand-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 sm:px-8">
          <span className="shrink-0 text-sm font-semibold">Estela DS</span>
          <ul className="flex items-center gap-1">
            {routes.map((r) => (
              <li key={r.slug}>
                <a
                  href={`#/${r.slug}`}
                  aria-current={r.slug === current ? 'page' : undefined}
                  className="block rounded-full px-3 py-1.5 text-sm whitespace-nowrap text-sand-600 hover:bg-sand-100 hover:text-sand-900 aria-[current=page]:bg-brand-100 aria-[current=page]:font-medium aria-[current=page]:text-brand-900"
                >
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="flex min-h-0 flex-1 flex-col">
        {route ? (
          <route.Component />
        ) : (
          <p className="mx-auto max-w-6xl px-4 py-10 text-sand-600 sm:px-8">
            No existe ninguna pantalla en <code>#/{current}</code>. Elige una en el menú.
          </p>
        )}
      </div>
    </div>
  )
}

export default App
