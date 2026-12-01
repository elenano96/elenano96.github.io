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

- Nombre: pasó a "Elena Miranda" en todo el sitio (`src/consts.ts`).
- El bloque Rol / Ubicación / Estado del inicio ya no existe: lo reemplaza la
  línea "Buenos Aires · LinkedIn · Email".
- [CONFIRMAR] El email queda visible en "Sobre mí". Para sacarlo, borrá esa
  línea de `contacts` en `src/views/About.astro`.

## 4. Proyecto 03 (Apacheta)

- Alexa aparece solo como comparación para imaginar la idea, y la página
  linkea a la presentación.
- [DECIDIR] La presentación es pública con el link e incluye datos personales
  (familiares docentes, piloto en sus escuelas). Revisá que estés cómoda con
  eso, ahora que se puede llegar a ella desde el sitio.
- Estado "En investigación" (`research`): pasalo a `building` cuando arranque
  la fase 0.

## 5. Proyecto 02 (Consultor de stacks)

- [COMPLETAR] Stack (hoy figura "Sin definir") y link cuando haya versión.

## 6. Sobre mí

- Armada con tu CV, sin nombres de empresas, clientes ni del regulador, y sin
  teléfono ni barrio. Texto en `src/content/pages/es/sobre-mi.md` y
  `src/content/pages/en/sobre-mi.md`.
- [REVISAR] Puse "cinco cuentas corporativas" y "más de diez bancos", que
  salen del CV. Sacalos si preferís no dar cifras.
- [DECIDIR] El CV dice "Inglés A2". No lo puse en el sitio.
- Foto: `src/assets/photos/elena-miranda.webp` (recortada arriba). Para
  cambiarla, reemplazá ese archivo con el mismo nombre.

## 7. Contenido v2 (rama `contenido-v2`): revisar

- [REVISAR] Apacheta: saqué cuatro frases tipo slogan ("se construye igual, de
  a poco y a la vista", "extiende su presencia…", la viñeta "Supervisado" y "el
  dispositivo es la parte fácil") y el paso "Busca y piensa" quedó "Busca".
- [REVISAR] Sobre mí: saqué "articulando negocio y tecnología" y "con foco en
  calidad y métricas"; el sector RPA quedó "industria y consumo masivo".
- [REVISAR] Descripciones para buscadores (`site.description`,
  `about.description`, `work.description`): armadas con la bajada del hero.
- [REVISAR] Las capturas de Toltech intranet y Abrapampa muestran, en letra
  muy chica, teléfono, email y dirección de los clientes.
- [REVISAR] La captura del curso inicial muestra la marca de una prepaga real;
  la página aclara que fue un ejercicio de curso.

## 8. Notas

- [COMPLETAR] Primera nota. Plantilla: `src/content/notes/es/plantilla.md`.
  Mientras no haya ninguna publicada, la sección Notas no aparece en el sitio;
  al publicar la primera (sin `draft: true`) aparece sola.
