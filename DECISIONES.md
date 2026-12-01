# DECISIONES

Una línea por decisión, con el porqué.

## Fase 1: base

- Gestor de paquetes: Bun. Es el que usa la plantilla (`bun.lock`) y estaba instalado; `npm` también funciona.
- Stack: el de la plantilla hoy. Astro 7, CSS nativo sin framework, Markdown con Sätteri, Expressive Code para bloques de código.
- Saqué autores, tags como páginas, subposts/series y tabla de contenidos. Es un sitio de una sola persona; menos piezas que mantener.
- Mantuve el soporte de Markdown de la plantilla (avisos `:::note`, código resaltado, fórmulas). Ya funciona y sirve para las notas.
- Favicon nuevo en SVG (cuadrado cobalto con tres líneas). Sin imágenes generadas ni logo inventado.
- Nombre público en minúsculas, tal como vino en los datos. Vive en una sola constante (`src/consts.ts`).
- Cuenta de GitHub `elenano96` (temporal, mientras se recupera `lenumiranda`). Repo `elenano96.github.io` para que el sitio quede en la raíz, sin `base`.
- Dominio propio `elenamiranda.com.ar` (NIC.ar, DNS en Cloudflare en modo "DNS only" para que GitHub emita el HTTPS). La URL pública no depende de la cuenta de GitHub, así que mover el repo no la cambia.

## Fase 2: bilingüe

- i18n nativo de Astro con `prefixDefaultLocale: false`. Español en `/`, inglés en `/en/`.
- URLs traducidas por sección: `/trabajos/` y `/en/work/`, `/notas/` y `/en/notes/`, `/sobre-mi/` y `/en/about/`. Se leen bien en cada idioma.
- Modelo de contenido: carpetas por idioma (`src/content/<colección>/es|en/`). La clave común es el nombre del archivo. Es lo más fácil de ver en el explorador de VS Code: si falta un archivo en una carpeta, falta la traducción.
- Campo opcional `permalink` para que la URL de cada pieza esté en su idioma sin romper el emparejamiento por nombre de archivo.
- Un solo diccionario de interfaz (`src/i18n/ui.ts`). TypeScript obliga a que cada clave exista en ES y EN.
- Cada página es un archivo mínimo en `src/pages/` que llama a una vista compartida en `src/views/`. Así el HTML se escribe una vez para los dos idiomas.
- Selector de idioma: lleva a la página equivalente; si no hay traducción, al inicio del otro idioma.
- `hreflang` en el `<head>` de cada página (es, en, x-default). El sitemap lista todas las URLs de ambos idiomas, sin alternates: el plugin solo empareja rutas idénticas y las nuestras están traducidas.
- RSS por idioma: `/rss.xml` y `/en/rss.xml`.
- 404 único con ambos idiomas: GitHub Pages sirve un solo `404.html`.
- `trailingSlash: "always"`: es como GitHub Pages sirve las carpetas; evita redirecciones.
- Los borradores (`draft: true`) se ven con `bun run dev` y no se publican.

## Fase 3: contenido

- Colección `work` con: `number`, `name`, `summary`, `stack`, `status` (published | building | soon), `year`, `link`, más `demo` y `demoPending` para la demo embebida.
- `year` es opcional: el proyecto 03 no tiene fecha y no inventé una.
- Trabajo 01: contenido tomado del README y la documentación del repo público `pm-dashboard-public`. Nombre: "Automation PM Dashboard", el nombre real del proyecto. "Qué aprendí" quedó afuera: es opinión tuya.
- Saqué "EVM" del sitio: la herramienta no calcula valor ganado, y "Qué mide" describe solo lo que el tablero calcula.
- Demo del tablero copiada al sitio (licencia MIT, datos ficticios) en vez de embeber la de la cuenta vieja: no depende de una cuenta a la que hoy no tenés acceso. Lleva `noindex` para no competir con el original en buscadores.
- En mobile la demo embebida ocupa el 75% de la altura de pantalla, y hay un link para abrirla completa.
- Proyecto 03: "Apacheta", con contenido tomado de tu presentación. Dejé afuera datos familiares, estadísticas y nombres que podrían ser de organizaciones. Clave de archivo `apacheta`.
- "Estado" en el inicio: "Construyendo 02, Consultor de stacks". Sale de los datos; no inventé disponibilidad laboral.
- Sobre mí: solo con los datos del pedido. El CV adjunto no se usó.
- Notas: una plantilla en ES y EN con `draft: true`. Sin notas publicadas, el listado muestra una línea sobria con link al RSS.

## Fase 4: diseño

- Sin barra lateral: cabecera horizontal alineada a la grilla. La plantilla tenía navegación lateral fija, que competía con la declaración tipográfica.
- Grilla insinuada con elementos reales de 1px (`<grid-lines>`), no con `linear-gradient`: los gradientes están prohibidos sin excepción.
- Archivo variable con eje de ancho (`wdth`): titulares condensados y pesados, texto en ancho normal. Chivo Mono para metadatos. Ambas por Fontsource, autoalojadas, `font-display: swap`.
- Acento `#1F3BE0` en claro (contraste 6,9:1 sobre el papel) y `#8496FF` en oscuro (6,6:1 sobre la tinta).
- Tema: botón de texto ("Oscuro" / "Claro"), sin íconos. Respeta la preferencia del sistema y recuerda la elección.
- Estado de cada trabajo: texto en mono con un cuadrado de 1px (lleno, medio, vacío). No es un badge.
- Índice de trabajos como lista ordenada con filas-link sobre la grilla, no `<table>`: permite que toda la fila sea clickeable e invierta color.
- Transiciones de página con View Transitions nativas de CSS (`@view-transition`), sin JavaScript. Con `prefers-reduced-motion` se desactivan.
- Secciones numeradas (01, 02...) en las páginas de caso, generadas por CSS.
- Imagen para compartir (Open Graph) tipográfica, generada desde el propio sitio con `scripts/og.mjs`.
- Links a GitHub ocultos (`github` y `repo` en null en `src/consts.ts`) mientras se usa la cuenta temporal: un perfil sin historia resta más de lo que suma.
- "Sobre mí" pasa a ser contenido en Markdown (`src/content/pages/`), no cadenas del diccionario: es texto largo y se edita como una nota.
- Experiencia sin nombres de empresas ni clientes: se describe por rol, período y tipo de proyecto o industria.
- Foto de perfil en la columna angosta derecha (fija al hacer scroll en desktop), con borde de 1px y sin redondeo. Astro genera versiones optimizadas por tamaño.
- Campo `linkType` en trabajos (repo, deck o site): la etiqueta del link dice qué abre.
- Notas oculta (menú, inicio, pie, RSS y sitemap) mientras no haya ninguna nota publicada. Aparece sola al publicar la primera, sin tocar código.
- Barra superior fija con fondo sólido. En mobile, un botón "Menú" abre un panel con el `popover` nativo del navegador: sin JavaScript, se cierra con Esc o tocando afuera, y atenúa la página con un color plano (sin desenfoque).
- Áreas táctiles de 44px como mínimo en la barra.
- Navegación anterior / siguiente al pie de cada trabajo.
- Links que abren en otra pestaña marcados con una flecha tipográfica (↗), oculta para lectores de pantalla. No es un ícono.
- En pantallas táctiles las filas-link invierten color al tocarlas (no hay hover).

## Fase 5: contenido v2

- Posicionamiento: "Gestión de proyectos y producto digital", ya no solo PM de automatización.
- Nombre público "Elena Miranda", con mayúsculas, en todo el sitio.
- Trabajos anteriores en la misma colección `work`, con `group: earlier`. Ejercicios de curso con `group: training`. Anterior / siguiente recorre solo su grupo.
- Tabla de anteriores con el mismo componente (`WorkIndex variant="earlier"`): Rol en lugar de Stack y Estado.
- Galerías con `<Image>` de Astro desde `src/assets/trabajos/`: genera `width`, `height`, `srcset` y `loading="lazy"`.
- Trabajo 01 renombrado "Tablero de seguimiento de proyectos" / "Project tracking dashboard". La URL no cambia.
- Estado nuevo `research` ("En investigación") para Apacheta. `building` se lee "En desarrollo".
- Contacto como componente (`ContactList`), usado en Sobre mí y al final del inicio.
- Herramientas: IA y desarrollo (con WordPress), Diseño, Gestión.
- La imagen para compartir muestra solo nombre y bajada.
