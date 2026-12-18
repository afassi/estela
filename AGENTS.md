# AGENTS.md

Manual de trabajo de este repositorio. Léelo antes de cada tarea.

## Qué es

**Estela DS** es mi design system para **Órbita**, la app de salud.

En Órbita, cada persona entra en su portal y ve sus recetas y la medicación que tiene que tomar, los análisis y chequeos que se ha hecho en el año y sus citas. También puede grabar sus consultas y tomar notas, hablar con un agente de IA sobre cómo se siente y ponerse objetivos de revisiones al año (vista, dientes, medicina general), con un panel de datos y métricas para seguirlo todo.

Estela DS reúne los fundamentos (colores, tipografía, espaciado…), los componentes y las pautas con los que se construye la interfaz de Órbita. Más contexto en el [README](README.md).

## Tecnología

- **React con TypeScript**, usando **Vite**.
- **Storybook** para ver, probar y documentar cada componente.
- **Tailwind** para los estilos.
- **Tabler Icons** para los iconos.
- **Ninguna librería de componentes.** Los componentes los creamos desde cero. No añadas librerías como MUI, Chakra, shadcn/ui, Radix, Headless UI o similares.

## Cómo trabajamos

- **En español**: conversación, explicaciones, mensajes de commit, títulos y descripciones de las PR.
- **Siempre en una rama con PR.** No se sube nada directamente a `main`: cada cambio va en su propia rama y se propone con una pull request.
- **Explicando los cambios sin jerga**: qué ha cambiado, por qué y cómo se puede comprobar, con palabras sencillas. Si hace falta un término técnico, explícalo en una frase.
- **Si cambias `package.json`, actualiza `package-lock.json` en la misma PR**, para que las dependencias instaladas coincidan siempre con las declaradas.
- **Cada pantalla vive en `src/screens/`**, en su propio archivo (por ejemplo, `src/screens/antes.tsx`). Aparece sola en el menú de la app y se abre en su propia dirección (`#/antes`). Puede exportar `title` con el nombre que se ve en el menú.
