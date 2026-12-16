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

Una librería de componentes en **React**, desarrollada con **Vite** y documentada en **Storybook**, donde cada componente se puede ver, probar y consultar de forma aislada.

Plan aproximado:

1. **Fundamentos**: tokens de color, tipografía, espaciado e iconos.
2. **Componentes básicos**: botón, enlace, campo de texto, selector, casilla, etiqueta, aviso, tarjeta.
3. **Componentes de Órbita**: medicación, cita, resultado de análisis, nota de consulta, objetivo de revisión.
4. **Visualización de datos**: gráficos e indicadores para el panel de métricas.
5. **Conversación**: piezas para el chat con el agente de IA.
6. **Documentación**: guía de uso de cada componente en Storybook.

## Estado

🚧 **En sus inicios.**

- [x] Entorno de trabajo preparado (Git y Node.js LTS).
- [x] Repositorio creado y README inicial.
- [ ] Proyecto base con React, Vite y Storybook.
- [ ] Fundamentos (*design tokens*).
- [ ] Primeros componentes.

Los pasos que vamos dando, uno a uno, están en el [journal](docs/journal.md).

## Requisitos

Para trabajar en el proyecto necesitas:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/es/download) versión LTS (22.12 o superior)

Las instrucciones para instalar el proyecto y arrancar Storybook se añadirán en cuanto esté creado el proyecto base.
