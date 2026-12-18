# Auditoría de Estela DS

Revisión del estado del design system el 18 de diciembre de 2026, con `main` en el commit `efbc5a1`.

Se han revisado los cuatro componentes de `src/components/` (Button, Input, Card y Badge) y las paletas de `src/index.css`. Las historias de Storybook y la página de muestra (`src/App.tsx`) no entran en esta auditoría.

**Resumen:**

- Hay **4 componentes**. Todos usan **Tailwind** para los estilos y **Tabler Icons** para los iconos.
- Los colores de marca salen de dos paletas propias: **`brand`** (coral, con `brand-400` = `#F09978`) y **`sand`** (grises cálidos). Están definidas en `src/index.css`.
- **Todavía no hay nombres según el uso** (`primary`, `text`, `border`…). Cada componente escribe directamente el tono concreto (`brand-400`, `sand-700`, `red-600`…).
- Los colores de sistema (información, éxito, aviso y error) son los de Tailwind: `sky`, `green`, `amber` y `red`.
- No hay valores arbitrarios de Tailwind (del tipo `w-[37px]` o `bg-[#abc]`) ni colores hexadecimales en las clases. Los valores escritos a mano son los **tamaños de los iconos** y los **colores de Tailwind por defecto** (sección 3).

---

## 1. Inventario de componentes

| Componente | Archivo | Variantes | Tamaños | Estados | Icono | Historias |
|---|---|---|---|---|---|---|
| **Button** | `src/components/Button.tsx` | `variant`: `primary` (por defecto), `secondary`, `ghost`, `danger` | `size`: `sm`, `md` (por defecto), `lg` | `loading`, `disabled`, `fullWidth` | Opcional, a la izquierda o a la derecha (`iconPosition`). Con `loading` se sustituye por un círculo girando. | 12 |
| **Input** | `src/components/Input.tsx` | Ninguna | Uno solo (40 px de alto) | Normal, con ayuda (`hint`), con error (`error`), `disabled` | Opcional, dentro del campo a la izquierda. Con error aparece un icono de alerta junto al mensaje. | 5 |
| **Card** | `src/components/Card.tsx` | Ninguna | Uno solo | — | Opcional, junto al título, dentro de un cuadrado de color | 4 |
| **Badge** | `src/components/Badge.tsx` | `tone`: `neutral` (por defecto), `info`, `success`, `warning`, `danger` | `size`: `sm`, `md` (por defecto) | — | Opcional, a la izquierda del texto | 4 |

### Detalle por componente

**Button**

| Tamaño | Alto | Relleno lateral | Separación con el icono | Texto | Icono |
|---|---|---|---|---|---|
| `sm` | 32 px (`h-8`) | 14 px (`px-3.5`) | 6 px (`gap-1.5`) | 14 px (`text-sm`) | 16 px |
| `md` | 40 px (`h-10`) | 20 px (`px-5`) | 8 px (`gap-2`) | 14 px (`text-sm`) | 18 px |
| `lg` | 48 px (`h-12`) | 24 px (`px-6`) | 8 px (`gap-2`) | 16 px (`text-base`) | 20 px |

| Variante | Fondo | Texto | Borde | Al pasar el ratón | Al pulsar |
|---|---|---|---|---|---|
| `primary` | `brand-400` | `brand-950` | — | `brand-500` | `brand-500` |
| `secondary` | `white` | `sand-900` | `ring-sand-300` | `sand-50` | `sand-100` |
| `ghost` | `transparent` | `brand-700` | — | `brand-50` | `brand-100` |
| `danger` | `red-600` | `white` | — | `red-700` | `red-800` |

Además, todas las variantes comparten:
- **Desactivado**: el botón se ve al 50 % de opacidad y el cursor indica que no se puede pulsar.
- **Foco con el teclado**: un contorno `brand-600` de 2 px, separado 2 px del botón.

**Input**

- **Partes**: etiqueta, campo, icono opcional y mensaje (ayuda o error).
- **Normal**: borde `sand-300`. Al seleccionarlo, el borde pasa a `brand-600` y a 2 px.
- **Con error**: borde `red-500`. Al seleccionarlo, `red-600`. El mensaje va en `red-700` con un icono de alerta.
- **Desactivado**: fondo `sand-50` y texto `sand-500`.

**Card**

- **Partes**: cabecera (icono, título y descripción), contenido y pie. Las tres son opcionales.
- **El pie** siempre queda pegado al borde inferior, aunque la tarjeta sea más alta que su contenido.

**Badge**

| Tamaño | Relleno | Separación con el icono | Texto | Icono |
|---|---|---|---|---|
| `sm` | 8 px × 2 px (`px-2 py-0.5`) | 4 px (`gap-1`) | 12 px (`text-xs`) | 12 px |
| `md` | 10 px × 4 px (`px-2.5 py-1`) | 6 px (`gap-1.5`) | 14 px (`text-sm`) | 14 px |

| Tono | Fondo | Texto | Borde |
|---|---|---|---|
| `neutral` | `sand-100` | `sand-700` | `ring-sand-200` |
| `info` | `sky-50` | `sky-800` | `ring-sky-200` |
| `success` | `green-50` | `green-800` | `ring-green-200` |
| `warning` | `amber-50` | `amber-800` | `ring-amber-200` |
| `danger` | `red-50` | `red-800` | `ring-red-200` |

---

## 2. Colores, espaciados y radios de Tailwind por componente

### Colores

| Componente | Paleta `brand` | Paleta `sand` | Colores de Tailwind por defecto |
|---|---|---|---|
| **Button** | 50, 100, 400, 500, 600, 700, 950 | 50, 100, 300, 900 | `white`, `transparent`, `red-600`, `red-700`, `red-800` |
| **Input** | 600 | 50, 300, 400, 500, 600, 900 | `white`, `red-500`, `red-600`, `red-700` |
| **Card** | 50, 700 | 50, 200, 600, 700, 900 | `white` |
| **Badge** | — | 100, 200, 700 | `sky-50`, `sky-200`, `sky-800`, `green-50`, `green-200`, `green-800`, `amber-50`, `amber-200`, `amber-800`, `red-50`, `red-200`, `red-800` |

### Espaciados y medidas

Cada paso de la escala de Tailwind vale 4 px: `2` = 8 px, `5` = 20 px…

| Componente | Relleno | Separación | Alto y ancho | Márgenes |
|---|---|---|---|---|
| **Button** | `px-3.5`, `px-5`, `px-6` | `gap-1.5`, `gap-2` | `h-8`, `h-10`, `h-12`, `w-full` | — |
| **Input** | `px-3`, `pl-10` (con icono) | `gap-1`, `gap-1.5` | `h-10`, `w-full` | `left-3` (posición del icono) |
| **Card** | `p-5`, `px-5`, `py-3` | `gap-2`, `gap-3`, `space-y-3` | `size-10` (cuadrado del icono) | `mt-0.5`, `mt-auto` |
| **Badge** | `px-2`, `px-2.5`, `py-0.5`, `py-1` | `gap-1`, `gap-1.5` | — | — |

### Radios, bordes y sombras

| Componente | Radio | Borde | Sombra |
|---|---|---|---|
| **Button** | `rounded-full` (píldora) | `ring-1` (solo `secondary`) y contorno de foco `outline-2` | — |
| **Input** | `rounded-lg` (8 px) | `ring-1`, y `ring-2` al seleccionarlo | — |
| **Card** | `rounded-xl` (12 px). El cuadrado del icono, `rounded-lg` (8 px). | `border`, y `border-t` en el pie | `shadow-sm` |
| **Badge** | `rounded-full` (píldora) | `ring-1` | — |

### Tipografía

| Componente | Tamaños | Grosor |
|---|---|---|
| **Button** | `text-sm`, `text-base` | `font-medium` |
| **Input** | `text-sm` | `font-medium` (etiqueta) |
| **Card** | `text-base` (título), `text-sm` (descripción y contenido) | `font-semibold` (título) |
| **Badge** | `text-xs`, `text-sm` | `font-medium` |

### Inconsistencias que se ven en estas tablas

- **Cuatro radios distintos**: píldora en Button y Badge, 8 px en Input y en el icono de Card, y 12 px en Card. Puede ser intencionado, pero no hay ninguna regla escrita.
- **Dos formas de dibujar el borde**: Card usa `border`, y Button, Input y Badge usan `ring`. Se ven casi igual, pero se escriben distinto.
- **Dos formas de marcar el foco**: Button usa un contorno separado (`outline`) y Input engorda el borde (`ring-2`).
- **El rojo de error no es el mismo en todas partes**: `red-600` en el fondo de Button `danger`, `red-500` y `red-600` en el borde de Input y `red-700` en su mensaje.
- **El alto no es igual**: Button `md` e Input miden lo mismo (40 px), pero no hay ninguna medida compartida que lo garantice.

---

## 3. Valores escritos a mano dentro de los componentes

Son valores concretos escritos directamente en el componente, en lugar de salir de un nombre del design system. Cuando existan nombres como `primary` o `danger`, estos son los sitios que habrá que cambiar.

### Colores hexadecimales

| Archivo | Línea | Valor | Nota |
|---|---|---|---|
| `src/components/Button.tsx` | 10 | `#F09978` | Solo aparece en un comentario de documentación, no en los estilos. Si cambia el color de marca, este comentario se quedaría desfasado. |

No hay más colores hexadecimales en los componentes. Todos los hexadecimales están en `src/index.css`, que es donde deben estar.

### Tamaños en píxeles (iconos)

Los iconos de Tabler reciben su tamaño como un número de píxeles, escrito en el componente:

| Archivo | Línea | Valor | Para qué |
|---|---|---|---|
| `src/components/Button.tsx` | 41 | `16`, `18`, `20` | Icono del botón en `sm`, `md` y `lg` |
| `src/components/Input.tsx` | 29 | `18` | Icono dentro del campo |
| `src/components/Input.tsx` | 50 | `16` | Icono de alerta del mensaje de error |
| `src/components/Card.tsx` | 28 | `22` | Icono de la cabecera |
| `src/components/Badge.tsx` | 35 | `12`, `14` | Icono de la etiqueta en `sm` y `md` |

Hay **seis tamaños de icono distintos** (12, 14, 16, 18, 20 y 22) y ninguna escala común. Además, el icono del campo y el del mensaje de error de Input tienen tamaños distintos (18 y 16).

### Colores de Tailwind por defecto

Son colores que no forman parte de las paletas `brand` ni `sand`:

| Archivo | Línea | Valores | Para qué |
|---|---|---|---|
| `src/components/Button.tsx` | 30 | `white` | Fondo de `secondary` |
| `src/components/Button.tsx` | 31 | `transparent` | Fondo de `ghost` |
| `src/components/Button.tsx` | 32 | `red-600`, `white`, `red-700`, `red-800` | Variante `danger`: fondo, texto, ratón encima y pulsado |
| `src/components/Input.tsx` | 39 | `white` | Fondo del campo |
| `src/components/Input.tsx` | 42 | `red-500`, `red-600` | Borde con error, normal y seleccionado |
| `src/components/Input.tsx` | 49 | `red-700` | Texto del mensaje de error |
| `src/components/Card.tsx` | 21 | `white` | Fondo de la tarjeta |
| `src/components/Badge.tsx` | 18 | `sky-50`, `sky-800`, `sky-200` | Tono `info` |
| `src/components/Badge.tsx` | 19 | `green-50`, `green-800`, `green-200` | Tono `success` |
| `src/components/Badge.tsx` | 20 | `amber-50`, `amber-800`, `amber-200` | Tono `warning` |
| `src/components/Badge.tsx` | 21 | `red-50`, `red-800`, `red-200` | Tono `danger` |

### Tonos de las paletas propias escritos directamente

Estos sí son de Estela DS, pero se escribe el tono concreto (`brand-400`) en lugar de un nombre según su uso (`primary`). Si un día cambia, por ejemplo, el tono del texto principal, habría que buscarlo y cambiarlo en cada archivo.

| Archivo | Líneas |
|---|---|
| `src/components/Button.tsx` | 29, 30, 31, 71 |
| `src/components/Input.tsx` | 23, 31, 39, 41, 42, 49 |
| `src/components/Card.tsx` | 21, 27, 32, 33, 37, 41 |
| `src/components/Badge.tsx` | 17 |

Algunos usos se repiten en varios componentes con el mismo significado y serían los primeros candidatos a tener nombre propio:

| Uso | Tono actual | Dónde |
|---|---|---|
| Texto principal | `sand-900` | Button 30, Input 23 y 39, Card 32 |
| Texto secundario | `sand-600` | Input 49, Card 33 |
| Borde | `sand-300` / `sand-200` | Button 30, Input 42 (`300`); Card 21 y 41, Badge 17 (`200`) |
| Fondo suave | `sand-50` | Button 30, Input 41, Card 41 |
| Foco | `brand-600` | Button 71, Input 42 |
| Fondo de superficie | `white` | Button 30, Input 39, Card 21 |

---

## 4. Nombres de props y variantes que un agente no adivinaría

Son nombres que no siguen la convención más habitual en otras librerías, o detalles que hay que saber para usar bien los componentes. Un agente de IA, o una persona nueva en el proyecto, probablemente se equivocaría con ellos.

### Iconos

- **`icon` recibe el icono, no un icono ya dibujado.** Se escribe `icon={IconPlus}` y no `icon={<IconPlus />}`. Esto vale para Button, Input, Card y Badge.
- **Los iconos son siempre de Tabler**, y se importan de `@tabler/icons-react` con el prefijo `Icon`: `IconPill`, `IconCalendar`…

### Button

- **`variant="ghost"`** es el botón que es solo texto. En otras librerías se llama `text`, `link`, `tertiary` o `plain`.
- **`variant="danger"`** es el botón rojo. En otras se llama `destructive`, `error` o `critical`.
- **No hay variante `outline`.** El botón con borde es `secondary`.
- **`iconPosition` usa `"left"` y `"right"`**, no `"start"` y `"end"`, ni props separadas como `leftIcon` o `rightIcon`.
- **`loading`**, no `isLoading`. **`fullWidth`**, no `block` ni `wide`.
- **Por defecto el botón no envía formularios**: es `type="button"`. Para enviar un formulario hay que escribir `type="submit"`.
- **`loading` también desactiva el botón.** No hace falta añadir `disabled`.

### Input

- **`label` es obligatorio.** No hay campo sin etiqueta. Para un campo sin etiqueta visible, este componente todavía no sirve.
- **`hint`** es el texto de ayuda. En otras librerías se llama `helperText`, `description` o `helpText`.
- **`error` es un texto, no un sí o un no.** Se escribe `error="El teléfono debe tener 9 cifras."`, no `error={true}`. Si hay error, sustituye a `hint`.
- **Input no tiene `size`.** Además, se ha quitado el `size` propio de los campos HTML, así que tampoco se puede usar para el ancho en caracteres.
- **No tiene `variant`.**

### Card

- **`footer`** es la zona de botones de abajo. En otras librerías se llama `actions`.
- **`description`** es el texto bajo el título. En otras se llama `subtitle` o `subheader`.
- **`title` solo acepta texto.** Se ha quitado el `title` propio de HTML, que muestra un texto al dejar el ratón encima.
- **No tiene `variant`, `padding` ni `onClick` pensado como tarjeta pulsable.** Acepta `onClick` porque admite todo lo de un `div`, pero no se comporta como un botón: no se puede usar con el teclado ni se anuncia como botón.

### Badge

- **El color se elige con `tone`, no con `variant` ni `color`.** Es el único componente que usa `tone`.
- **Los tonos son `neutral`, `info`, `success`, `warning` y `danger`.** No existen `default`, `error`, `primary` ni `secondary`.
- **Solo hay dos tamaños: `sm` y `md`.** Button tiene además `lg`.

### Nombres del proyecto

- **Las paletas propias se llaman `brand` y `sand`.** `sand` no es un color de Tailwind y nadie lo adivinaría. Se usan como cualquier color: `bg-brand-400`, `text-sand-700`.
- **Los tipos con las opciones no se exportan.** No se puede importar `ButtonVariant`, `ButtonSize`, `BadgeTone` ni `BadgeSize`. Para usarlos hay que escribir `ButtonProps['variant']`.
- **Las historias de Storybook están en español**, también los nombres de las exportaciones: `Tamaños`, `ConIcono`, `Cargando`. Su sección en Storybook es `Componentes/…`, no `Components/…`.
- **Al crear un componente hay que actualizar `docs/componentes.md`**, que es la fuente de la tabla de estado. La página Status de Storybook solo la lee.
- **Los mismos nombres significan cosas distintas según el componente**: `danger` es una variante en Button y un tono en Badge, y `size` existe en Button y en Badge, pero no en Input ni en Card.
