# CLAUDE.md

Sitio personal bilingüe de elena miranda. Astro 7, CSS nativo (sin Tailwind ni
framework de UI), Markdown. Publicado en GitHub Pages.

## Contexto para cada sesión nueva

Leé esto, `PENDIENTES.md` (lo que falta, por impacto) y `DECISIONES.md` (lo
ya decidido: no volver a discutirlo) antes de proponer cambios.

- Sitio publicado: https://elenamiranda.com.ar (ES en `/`, EN en `/en/`).
- Repo: `elenano96/elenano96.github.io`, rama `main`. Cuenta de GitHub
  temporal: la original `lenumiranda` está en recuperación. Mientras tanto
  el sitio no muestra links a GitHub (`github` y `repo` en null en
  `src/consts.ts`).
- Dominio en NIC.ar, DNS en Cloudflare: 4 registros A a GitHub Pages y CNAME
  `www`, **todos "DNS only" (nube gris)**. No activar el proxy naranja.
- GitHub Pages: origen "GitHub Actions", custom domain cargado, Enforce HTTPS.
- Sesiones en la nube: usar el entorno "elenano96.github.io" (tiene el repo
  y permite entrar al sitio publicado para verificarlo).
- Proyecto 03 (Apacheta) linkea a una presentación en claude.ai que Elena
  actualiza aparte. El tablero (01) es copia de `lenumiranda/pm-dashboard-public`.
- Elena trabaja desde distintos dispositivos y su nivel de programación es
  básico: explicaciones paso a paso, en español.

### Flujo de trabajo

1. `git pull` antes de tocar nada: puede haber cambios hechos desde otra
   sesión o desde la web de GitHub.
2. Hacer el cambio en ES y EN, correr `bun run build` (0 errores).
3. Revisar visualmente si es un cambio de diseño (ver "Dirección visual").
4. Commit con mensaje en español y `git push` a `main`: se publica solo en
   alrededor de un minuto. Verificar en https://elenamiranda.com.ar.
5. Si cambia algo pendiente o se toma una decisión, actualizar
   `PENDIENTES.md` o `DECISIONES.md` en el mismo commit.

## Comandos

```bash
bun install        # instalar dependencias (o: npm install)
bun run dev        # servidor local en http://localhost:4321 (muestra borradores)
bun run build      # astro check + build a dist/. Tiene que terminar sin errores
bun run preview    # sirve dist/ para revisar el resultado final
```

Publicar: `git push` a `main`. El workflow `.github/workflows/deploy.yml`
compila y publica en GitHub Pages. No hay paso manual.

Dominio: `https://elenamiranda.com.ar` (DNS en Cloudflare, registros en modo
"DNS only"). La dirección vive en `site` de `astro.config.ts` y en
`public/CNAME`; si cambia, actualizar los dos y Settings → Pages → Custom domain.

## Regla 1: todo cambio de contenido va en ES y EN

- Textos de interfaz: `src/i18n/ui.ts`. Una clave nueva va en `es` y en `en`
  (TypeScript falla si falta una). Nada de texto visible escrito directo en
  componentes.
- Contenido: `src/content/<colección>/es/<clave>.md` y
  `src/content/<colección>/en/<clave>.md`. **El mismo nombre de archivo** en
  las dos carpetas es lo que empareja los idiomas.
- El inglés se escribe como texto original, no como traducción literal.
- La URL de cada pieza sale del campo `permalink` (o del nombre de archivo).
- Rutas de sección: `ROUTES` en `src/i18n/index.ts`. Links internos siempre con
  `href(lang, ruta, slug?)` o `withBase()`, nunca escritos a mano: así respetan
  idioma y `base`.

## Regla 2: contenido

- No inventar experiencia, métricas, clientes, testimonios ni opiniones de
  Elena. Lo que no se sabe queda afuera del sitio y se anota como
  `[COMPLETAR]` en `PENDIENTES.md`. Nunca un `[COMPLETAR]` visible.
- Nunca publicar nombres de empresas o clientes reales ni datos reales de
  proyectos. Toda demo usa datos ficticios y lo dice.
- Sin lorem ipsum, sin frases de relleno, sin buzzwords.
- Primera persona, concreto, corto.
- No publicar notas inventadas. Una nota en proceso lleva `draft: true`.

## Estructura

```
src/
  consts.ts            nombre, GitHub, LinkedIn, email
  content.config.ts    esquemas de las colecciones work y notes
  content/work/es|en   trabajos (uno por archivo, emparejados por nombre)
  content/notes/es|en  notas
  i18n/ui.ts           diccionario único ES/EN
  i18n/index.ts        idiomas, rutas y helpers de links
  views/               una vista por tipo de página, compartida por los idiomas
  pages/               rutas: ES en la raíz, EN en en/. Solo llaman a una vista
  components/          Header, Footer, Head, WorkIndex, NoteIndex, PageHead
  styles/              tokens y tipografía
```

Campos de un trabajo: `number`, `name`, `summary`, `stack` (lista), `group`
(`current` | `earlier` | `training`), `status` (`published` | `building` |
`research` | `soon`, opcional), `year` (número o texto), `role`, `context`,
`gallery` (lista de `src` en `src/assets/trabajos/` + `alt`), `link`,
`permalink`, y para la demo `demo` (ruta dentro de `public/`) o
`demoPending: true`.

## Dirección visual: "documento técnico editorial"

El sitio se lee como una especificación de ingeniería bien compuesta, no como
una landing.

- Todo alineado a la izquierda y asimétrico. Nada centrado.
- Grilla de 12 columnas insinuada con líneas de 1px (`<grid-lines>`).
- Inicio: declaración tipográfica grande a la izquierda y columna angosta de
  metadatos en mono a la derecha.
- Trabajos como índice numerado (01, 02, 03), no como cards. La fila invierte
  color al pasar el mouse. En mobile pasa a lista apilada con la numeración.
- Separación por líneas y espacio, no por cajas. Esquinas rectas (0 a 2px).
- Movimiento: solo transición de página y hover. Respeta
  `prefers-reduced-motion`.
- Barra superior fija con fondo sólido. En mobile, menú con `popover` nativo.
  Áreas táctiles de 44px mínimo.
- Notas se oculta sola mientras no haya notas publicadas.
- Responsive desde 360px. Contraste AA mínimo en claro y oscuro.

### Prohibido

- Gradientes de cualquier tipo, y texto con gradiente.
- Inter, system-ui o Roboto como fuente visible.
- Hero centrado con dos botones. Grilla de tres cards con ícono arriba.
- Glassmorphism, sombras suaves, bordes muy redondeados, badges tipo píldora.
- Emojis, íconos decorativos, ilustraciones o imágenes generadas, blobs.
- Paletas crema + terracota o negro + verde ácido.
- Secciones "Skills" con barras de porcentaje, contadores animados, efecto
  máquina de escribir.
- Un segundo color de acento.

Después de un cambio visual: compilar, mirar inicio, un trabajo y sobre mí en
desktop y mobile, claro y oscuro, y revisar contra esta lista.

## Tokens

Fuentes (`src/styles/fonts.css`, importadas en `src/layouts/Layout.astro`):

- `--font-sans`: Archivo Variable (ejes peso y ancho). Títulos y texto.
  Titulares: peso 700 a 800, `font-stretch` 68% a 88%, interletra negativa.
- `--font-mono`: Chivo Mono Variable. Metadatos, fechas, tags, numeración,
  navegación. Tamaño `--step-mono`, casi siempre en mayúsculas.
- Autoalojadas con Fontsource, `font-display: swap`.

Color (`src/styles/color.css`, con `light-dark()`; claro / oscuro):

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--background` | `#f1f3f5` | `#101216` | papel / tinta |
| `--foreground` | `#111318` | `#e9ecf0` | texto, líneas fuertes |
| `--muted-foreground` | `#535a66` | `#a3aab6` | metadatos |
| `--border` | `#c6ccd4` | `#343943` | líneas entre filas |
| `--rule` | `#e3e7eb` | `#1b1e24` | líneas de la grilla |
| `--accent` | `#1f3be0` | `#8496ff` | links y estado activo. Único acento |

Tipografía (`src/styles/typography.css`): `--step--1` a `--step-3` (texto),
`--step-mono`, `--step-title` (títulos de página), `--step-display` (nombre en
el inicio).

Espaciado y grilla (`src/styles/layout.css`): escala `--space-3xs` a
`--space-3xl` y pares fluidos (`--space-s-m`, etc.). `--frame-max` 90rem,
`--frame-pad`, `--grid-gap`. Un contenedor con `data-grid` es una grilla de 12
columnas; el corte a desktop es `56rem`.

Forma (`src/styles/shape.css`): `--radius-sm` 2px como máximo, `--duration`
120ms.

## Estilo de código

- Estilos dentro de cada componente `.astro` con CSS nativo y anidado, usando
  los tokens. Sin clases utilitarias.
- Ediciones puntuales; no reescribir archivos completos sin necesidad.
- No dejar referencias a la plantilla original fuera de `LICENSE` y del
  crédito del `README.md`.
