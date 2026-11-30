# PENDIENTES

Lo que falta completar, en orden de impacto. Nada de esto se ve en el sitio:
lo que no estaba en los datos quedó afuera.

## 1. Tablero (trabajo 01): "Qué aprendí"

- [COMPLETAR] Es la única sección del caso que falta. No la escribí porque es
  opinión tuya. Va al final de `src/content/work/es/tablero.md` y
  `src/content/work/en/tablero.md`, como `## Qué aprendí` / `## What I learned`.
- [REVISAR] Reescribí el caso con lo que dice el README del repo
  `pm-dashboard-public`. Ojo: tu bajada original decía "métricas de valor
  ganado (EVM)", pero la herramienta no calcula EVM (mide tiempo transcurrido,
  consumo de horas, avance manual y desvío de plazo). Lo saqué del sitio.
  Revisalo también en tu CV.
- [DECIDIR] La demo es una copia alojada en este sitio
  (`public/demos/automation-pm-dashboard/`). Si actualizás el repo original,
  hay que volver a copiar `index.html`, `config.js` y `data/projects.js`.

## 2. Cuenta de GitHub

- [DECIDIR] Mientras uses la cuenta temporal `elenano96`, el sitio no muestra
  links a GitHub (perfil ni código). Para mostrarlos, completá `github` y
  `repo` en `src/consts.ts`.
- [DECIDIR] Cuando recuperes `lenumiranda`: podés transferir el repo; con el
  dominio propio la URL no cambia. Después de transferir, volvé a cargar el
  dominio en Settings → Pages.
- El trabajo 01 sí linkea al repo público `lenumiranda/pm-dashboard-public`.
  Si la cuenta vieja fue hackeada (no solo perdiste el acceso), sacá ese
  `link` hasta recuperarla.

## 3. Datos personales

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
