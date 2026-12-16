# Journal de Estela DS

Diario de los pasos que vamos dando para montar Estela DS. Cada entrada cuenta **qué hicimos**, **por qué** y **cómo comprobarlo**, con palabras sencillas.

Las entradas más recientes van **arriba**. Al final del archivo hay una plantilla para añadir entradas nuevas.

---

## Resumen rápido

| # | Fecha | Paso | PR |
|---|---|---|---|
| 7 | 2026-12-16 | Este journal | [#6](https://github.com/afassi/estela/pull/6) |
| 6 | 2026-12-16 | Storybook pasa a la versión 11 | [#5](https://github.com/afassi/estela/pull/5) |
| 5 | 2026-11-30 | Storybook y tabla de estado de componentes | [#4](https://github.com/afassi/estela/pull/4) |
| 4 | 2026-11-30 | Primeros componentes: Button, Input, Card y Badge | [#3](https://github.com/afassi/estela/pull/3) |
| 3 | 2026-11-30 | Tailwind CSS y Tabler Icons | [#2](https://github.com/afassi/estela/pull/2) |
| 2 | 2026-11-30 | Proyecto base con React, TypeScript y Vite | [#1](https://github.com/afassi/estela/pull/1) |
| 1 | 2026-11-30 | README, AGENTS.md y CLAUDE.md | — (directo en `main`) |
| 0 | antes | Entorno de trabajo: Git y Node.js | — |

---

## 7 · 2026-12-16 · Creamos este journal

**Qué hicimos:** añadimos `docs/journal.md`, este archivo, y reconstruimos los pasos anteriores a partir del historial del repositorio.

**Por qué:** para tener en un solo sitio, y en orden, todo lo que vamos haciendo para instalar y montar el design system, sin tener que leer commits uno a uno.

**Cómo comprobarlo:** abre `docs/journal.md` en GitHub.

---

## 6 · 2026-12-16 · Storybook pasa a la versión 11

**Qué hicimos:**

- Subimos Storybook de la versión 10 a la 11 (`storybook`, `@storybook/react-vite` y `@storybook/addon-docs`).
- Añadimos `eslint-plugin-storybook`, que revisa que las historias estén bien escritas.
- Ahora `npm run storybook` abre el navegador solo al arrancar.

**Por qué:** para estar en la última versión y recibir mejoras y correcciones.

**Cómo comprobarlo:**

```bash
npm install
```

```bash
npm run storybook
```

Se abre `http://localhost:6006` con los componentes.

---

## 5 · 2026-11-30 · Storybook y tabla de estado

**Qué hicimos:**

- Instalamos **Storybook**, la herramienta para ver y probar cada componente por separado.
- Configuración en la carpeta `.storybook/`. Storybook carga los estilos de Tailwind para que los componentes se vean igual que en la app.
- Una "historia" (un ejemplo interactivo) por componente: `src/components/*.stories.tsx`.
- Una página **Status** dentro de Storybook que muestra la tabla de `docs/componentes.md`, con el estado de cada componente.

**Por qué:** Storybook es el escaparate y el banco de pruebas del design system.

**Cómo comprobarlo:** `npm run storybook` y busca la página *Status* en el menú lateral.

---

## 4 · 2026-11-30 · Primeros componentes

**Qué hicimos:** creamos desde cero cuatro componentes en `src/components/`:

- **Button** (botón)
- **Input** (campo de texto)
- **Card** (tarjeta)
- **Badge** (etiqueta pequeña)

Se exportan todos juntos desde `src/components/index.ts`.

**Por qué:** son las piezas más básicas, las que casi cualquier pantalla de Órbita va a necesitar.

**Cómo comprobarlo:** `npm run dev` y abre `http://localhost:3000`.

---

## 3 · 2026-11-30 · Tailwind CSS y Tabler Icons

**Qué hicimos:**

- Instalamos **Tailwind CSS v4** (estilos con clases ya hechas) y lo conectamos a Vite.
- Instalamos **Tabler Icons** (`@tabler/icons-react`) para los iconos.
- Creamos una página de muestra con los valores que trae Tailwind por defecto: colores, anchos, radios y tamaños de texto. Servirá de punto de partida para definir nuestros propios fundamentos.

**Por qué:** son las herramientas de estilos e iconos acordadas en `AGENTS.md`.

**Cómo comprobarlo:** `npm run dev` y revisa la página de muestra en `http://localhost:3000`.

---

## 2 · 2026-11-30 · Proyecto base con React, TypeScript y Vite

**Qué hicimos:** creamos el esqueleto del proyecto:

- **React** con **TypeScript** (JavaScript con comprobación de tipos, que avisa de errores antes de ejecutar).
- **Vite**, que arranca el proyecto en local y lo prepara para publicar. La app se abre siempre en el puerto 3000.
- **ESLint**, que revisa el código en busca de errores comunes.

**Por qué:** es la base técnica sobre la que se monta todo lo demás.

**Cómo comprobarlo:**

```bash
npm install
```

```bash
npm run dev
```

---

## 1 · 2026-11-30 · README, AGENTS.md y CLAUDE.md

**Qué hicimos:**

- `README.md`: qué es Órbita, qué es Estela DS y el plan de trabajo.
- `AGENTS.md`: el manual de trabajo del repositorio (tecnología, idioma, ramas y PR).
- `CLAUDE.md`: apunta a `AGENTS.md` para que Claude siga las mismas normas.

**Por qué:** dejar claro desde el principio qué construimos y cómo trabajamos.

---

## 0 · Antes de empezar · Entorno de trabajo

**Qué hicimos:** instalamos en el ordenador:

- [Git](https://git-scm.com/), para guardar el historial de cambios.
- [Node.js](https://nodejs.org/es/download) versión LTS (22.12 o superior), para instalar dependencias y arrancar el proyecto.

**Cómo comprobarlo:**

```bash
git --version
```

```bash
node --version
```

---

## Próximos pasos

Según el plan del README:

- [ ] Fundamentos (*design tokens*): colores, tipografía, espaciado e iconos de Órbita.
- [ ] Más componentes básicos: enlace, selector, casilla, aviso.
- [ ] Componentes de Órbita: medicación, cita, resultado de análisis, nota de consulta, objetivo de revisión.
- [ ] Visualización de datos para el panel de métricas.
- [ ] Piezas de conversación para el chat con el agente de IA.
- [ ] Documentación de uso de cada componente en Storybook.

---

## Plantilla para nuevas entradas

Copia esto arriba del todo (debajo del resumen), súmale 1 al número y añade una fila al resumen.

```markdown
## N · AAAA-MM-DD · Título corto

**Qué hicimos:**

**Por qué:**

**Cómo comprobarlo:**
```
