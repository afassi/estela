# Estela DS

**Estela DS** es el design system de **Órbita**, una app de salud personal.

Reúne los colores, la tipografía, los componentes y las pautas que usamos para diseñar y construir Órbita, para que toda la app se vea, se lea y funcione de forma coherente.

---

## Qué es Órbita

Órbita es un portal de salud personal. Cada persona entra en su espacio y tiene a mano todo lo relacionado con su salud:

- **Recetas y medicación**: qué tiene recetado y qué tiene que tomar, y cuándo.
- **Análisis y chequeos**: los que se ha hecho a lo largo del año.
- **Citas**: las próximas y las pasadas, por ejemplo con el dentista o con su médico de cabecera.
- **Consultas grabadas y notas**: puede grabar sus consultas médicas y tomar notas para no olvidar nada.
- **Agente de IA**: puede hablar con un asistente sobre cómo se siente.
- **Objetivos de revisiones**: se marca cuántas revisiones quiere hacerse al año (vista, dientes, medicina general…).
- **Panel de datos y métricas**: un panel para seguir de un vistazo su medicación, sus chequeos, sus citas y sus objetivos.

## Qué es Estela DS

Estela DS es la base visual y de interacción de Órbita. Incluye:

- **Fundamentos**: color, tipografía, espaciado, iconografía, sombras y radios, definidos como *design tokens*.
- **Componentes**: piezas reutilizables de interfaz (botones, campos de formulario, tarjetas, listas, navegación, avisos…).
- **Patrones**: combinaciones de componentes para casos concretos de Órbita, como una tarjeta de medicación, una cita, un resultado de análisis o un gráfico del panel de métricas.
- **Pautas**: cómo y cuándo usar cada pieza, con criterios de accesibilidad y de tono.

Al ser una app de salud, Estela DS prioriza:

- **Claridad**: la información médica tiene que entenderse a la primera.
- **Accesibilidad**: buen contraste, tamaños de texto legibles y uso con teclado y lector de pantalla.
- **Calma y confianza**: una interfaz tranquila que no genere ansiedad.
- **Privacidad**: patrones pensados para mostrar datos sensibles con cuidado.

## Para quién es

- **Personas de diseño**: para diseñar pantallas de Órbita con piezas ya definidas, sin reinventarlas.
- **Personas de desarrollo**: para construir la interfaz con componentes React listos para usar.
- **Producto y contenido**: para tener una referencia común de cómo se ve y cómo habla Órbita.

Y, al final, para quienes usan **Órbita**: una experiencia coherente y fácil de usar es parte de cuidar su salud.

## Qué vamos a construir

Una librería de componentes propia, hecha desde cero y documentada en **Storybook**, donde cada componente se puede ver, probar y consultar por separado.

**Tecnología:**

- **React con TypeScript**, usando **Vite**.
- **Tailwind CSS v4** para los estilos.
- **Tabler Icons** para los iconos.
- **Storybook 11** para ver y documentar los componentes.
- **Ninguna librería de componentes**: todos los componentes se crean desde cero.

Plan aproximado:

1. **Fundamentos**: tokens de color, tipografía, espaciado e iconos.
2. **Componentes básicos**: botón, enlace, campo de texto, selector, casilla, etiqueta, aviso, tarjeta.
3. **Componentes de Órbita**: medicación, cita, resultado de análisis, nota de consulta, objetivo de revisión.
4. **Visualización de datos**: gráficos e indicadores para el panel de métricas.
5. **Conversación**: piezas para el chat con el agente de IA.
6. **Documentación**: guía de uso de cada componente en Storybook.

## Estado

🚧 **En construcción.** Ya hay proyecto, paleta de color y primeros componentes. Lo siguiente son los fundamentos con nombres según su uso.

- [x] Entorno de trabajo preparado (Git, Node.js LTS y GitHub CLI).
- [x] Repositorio, README y manual de trabajo ([AGENTS.md](AGENTS.md)).
- [x] Proyecto base con React, TypeScript y Vite.
- [x] Tailwind CSS v4 y Tabler Icons.
- [x] Storybook 11, con una historia por componente.
- [x] Paleta de color: `brand` (color de marca, #F09978) y `sand` (grises cálidos).
- [x] Primeros componentes: Button, Input, Card y Badge.
- [ ] Fundamentos con nombres según su uso (`primary`, `danger`, `text`, `border`…), y también tipografía, espaciado y radios.
- [ ] Más componentes básicos: casilla, selector, aviso, navegación, avatar…
- [ ] Componentes de Órbita: medicación, cita, resultado de análisis…

El estado de cada componente está en **[docs/componentes.md](docs/componentes.md)**. Es la única fuente: Storybook lo enseña en su página **Status**.

## Cómo empezar

### Requisitos

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/es/download), versión LTS (22.12 o superior)

### Instalar

Descarga el proyecto y entra en su carpeta:

```bash
git clone https://github.com/afassi/estela.git
```

```bash
cd estela
```

Instala lo que necesita:

```bash
npm ci
```

### Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre la app en **http://localhost:3000** |
| `npm run storybook` | Abre Storybook en **http://localhost:6006** |
| `npm run lint` | Revisa el código y avisa de fallos |
| `npm run build` | Comprueba el código y prepara la versión final de la app en `dist/` |
| `npm run build-storybook` | Prepara Storybook para publicarlo como web, en `storybook-static/` |

Si el puerto 3000 o el 6006 está ocupado, el comando avisa con un error en lugar de abrirse en otro puerto.

## Dónde está cada cosa

| Carpeta o archivo | Qué hay |
|---|---|
| `src/App.tsx` | El índice de la app: el menú de arriba y las direcciones de cada página (`#/tailwind`, `#/antes`…). |
| `src/screens/` | Las pantallas, una por archivo. Cada una aparece sola en el menú y se abre en `#/` más el nombre del archivo. |
| `src/pages/Tailwind.tsx` | La página con los valores por defecto de Tailwind y la muestra de componentes. |
| `src/components/` | Los componentes (`Button.tsx`…) y, al lado, sus historias de Storybook (`Button.stories.tsx`…). |
| `src/index.css` | Carga Tailwind y define las paletas de Estela DS. Es el único sitio donde están escritos los colores. |
| `src/stories/` | Páginas de Storybook que no son de un componente: **Status** y **Fundamentos → Color**. |
| `docs/componentes.md` | La tabla de estado de los componentes. |
| `.storybook/` | La configuración de Storybook. |
| `AGENTS.md` | El manual de trabajo: cómo trabajamos en este repositorio. |
