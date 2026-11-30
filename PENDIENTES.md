# PENDIENTES

Lo que falta completar, en orden de impacto. Nada de esto se ve en el sitio:
lo que no estaba en los datos quedó afuera.

## 1. Tablero (trabajo 01): demo o captura

- [COMPLETAR] Demo con datos ficticios. Copiá el HTML a
  `public/demos/tablero/index.html` y en `src/content/work/es/tablero.md` y
  `src/content/work/en/tablero.md` reemplazá `demoPending: true` por
  `demo: /demos/tablero/index.html`. Antes de publicarlo, revisá que no tenga
  nombres de clientes, empresas ni datos reales.
- Mientras tanto la página muestra un recuadro que dice "Captura pendiente".

## 2. Tablero (trabajo 01): texto del caso

- [COMPLETAR] Sección "Qué aprendí" (no está en la página: no la inventé).
- [COMPLETAR] Sección "Decisiones": hoy tiene solo dos puntos que salen de tus
  datos. Sumá las decisiones reales de diseño.
- [CONFIRMAR] "Qué mide": puse las métricas estándar de valor ganado
  (PV, EV, AC, SV, CV, SPI, CPI). Sacá las que el tablero no muestre.
- [CONFIRMAR] Stack "HTML, CSS, JavaScript" (lo deduje de que es un archivo HTML).
- [CONFIRMAR] Año 2026.

## 3. Datos personales

- [DECIDIR] El sitio está en la cuenta temporal `elenano96`. Cuando recuperes
  `lenumiranda`, elegí si lo dejás ahí o lo transferís (cambia la URL, salvo
  que conectes un dominio propio). Se cambia en `src/consts.ts` y `astro.config.ts`.
- [CONFIRMAR] Nombre en minúsculas ("elena miranda"), tal como lo escribiste.
  Se cambia en `src/consts.ts`.
- [CONFIRMAR] Bloque "Estado" del inicio: dice "Construyendo 02, Consultor de
  stacks". Se cambia en `src/i18n/ui.ts` (`home.meta.statusValue`, ES y EN).
- [CONFIRMAR] El email queda visible en "Sobre mí". Para sacarlo, borrá esa
  línea de `contacts` en `src/views/About.astro`.

## 4. Proyecto 03 (con Alexa)

- [COMPLETAR] Línea de resumen: en tus datos vino sin completar, quedó como
  "Detalles próximamente". Archivos: `src/content/work/es/alexa.md` y
  `src/content/work/en/alexa.md`.
- [CONFIRMAR] Traducción del nombre: "Project with Alexa".

## 5. Proyecto 02 (Consultor de stacks)

- [COMPLETAR] Stack (hoy figura "Sin definir") y link cuando haya versión.

## 6. Sobre mí

- [COMPLETAR] Está armada solo con los datos que pasaste, por eso es corta.
  Tu CV no se usó para el sitio. Si querés sumar experiencia, pasame qué partes
  se pueden publicar (sin nombres de empresas ni clientes).

## 7. Notas

- [COMPLETAR] Primera nota. Plantilla: `src/content/notes/es/plantilla.md`.
