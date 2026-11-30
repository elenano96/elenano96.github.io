// Diccionario único de interfaz. Toda cadena visible que no venga de
// src/content/ vive acá, en ambos idiomas. Si agregás una clave en "es",
// TypeScript exige la misma clave en "en".

export const LOCALES = ["es", "en"] as const
export type Lang = (typeof LOCALES)[number]
export const DEFAULT_LANG: Lang = "es"

const es = {
  "site.description":
    "Project manager de automatización y estudiante de Sistemas en la UBA. Diseño y construyo herramientas para gestionar proyectos de software.",
  "site.skip": "Saltar al contenido",
  "site.locale": "es-AR",

  "nav.label": "Principal",
  "nav.work": "Trabajos",
  "nav.notes": "Notas",
  "nav.about": "Sobre mí",

  "lang.label": "Idioma",
  "lang.es": "Español",
  "lang.en": "English",

  "theme.label": "Cambiar tema",
  "theme.toDark": "Oscuro",
  "theme.toLight": "Claro",

  "home.lede":
    "Gestiono proyectos de automatización y estudio Sistemas en la UBA. Vengo del diseño UX/UI: diseño y construyo herramientas para gestionar proyectos de software.",
  "home.meta.role": "Rol",
  "home.meta.roleValue": "Project manager de automatización",
  "home.meta.location": "Ubicación",
  "home.meta.locationValue": "Buenos Aires, Argentina",
  "home.meta.status": "Estado",
  "home.meta.statusValue": "Construyendo 02, Consultor de stacks",
  "home.work": "Índice de trabajos",
  "home.notes": "Últimas notas",
  "home.allNotes": "Todas las notas",

  "work.title": "Trabajos",
  "work.description": "Índice de herramientas que diseñé y construí.",
  "work.col.number": "N.º",
  "work.col.name": "Nombre",
  "work.col.summary": "Resumen",
  "work.col.stack": "Stack",
  "work.col.status": "Estado",
  "work.col.year": "Año",
  "work.col.link": "Link",
  "work.status.published": "Publicado",
  "work.status.building": "En construcción",
  "work.status.soon": "Próximamente",
  "work.kicker": "Trabajo",
  "work.back": "Volver al índice",
  "work.repo": "Repositorio",
  "work.demo.full": "Abrir la demo completa",
  "work.demo.caption": "Demo con datos ficticios. Lo que edites queda solo en tu navegador.",
  "work.demo.pending":
    "Captura pendiente. La demo se publica con datos ficticios.",
  "work.demo.figure": "Fig.",
  "work.none": "Sin definir",

  "notes.title": "Notas",
  "notes.description": "Notas sobre gestión de proyectos, automatización y diseño.",
  "notes.empty": "Todavía no hay notas publicadas.",
  "notes.rss": "Suscribirse por RSS",
  "notes.kicker": "Nota",
  "notes.back": "Volver a notas",
  "notes.draft": "Borrador: solo visible en desarrollo",

  "about.title": "Sobre mí",
  "about.description":
    "Project manager de automatización y estudiante de Sistemas en la UBA, con base en UX/UI.",
  "about.p1":
    "Soy project manager de automatización y estudio Sistemas en la Universidad de Buenos Aires. Mi base es el diseño UX/UI.",
  "about.p2":
    "Diseño y construyo herramientas para gestionar proyectos de software. Las que están publicadas o en construcción figuran en el",
  "about.p2Link": "índice de trabajos",
  "about.p3": "Vivo en Buenos Aires, Argentina.",
  "about.contact": "Contacto",
  "about.email": "Email",

  "footer.rss": "RSS",
  "footer.source": "Código",

  "404.title": "Página no encontrada",
  "404.body": "Esta página no existe.",
  "404.home": "Ir al inicio",
}

const en: Record<keyof typeof es, string> = {
  "site.description":
    "Automation project manager and Systems student at the University of Buenos Aires. I design and build tools for running software projects.",
  "site.skip": "Skip to content",
  "site.locale": "en",

  "nav.label": "Main",
  "nav.work": "Work",
  "nav.notes": "Notes",
  "nav.about": "About",

  "lang.label": "Language",
  "lang.es": "Español",
  "lang.en": "English",

  "theme.label": "Switch theme",
  "theme.toDark": "Dark",
  "theme.toLight": "Light",

  "home.lede":
    "I manage automation projects and study Systems at the University of Buenos Aires. I started out in UX/UI, and I design and build tools for running software projects.",
  "home.meta.role": "Role",
  "home.meta.roleValue": "Automation project manager",
  "home.meta.location": "Location",
  "home.meta.locationValue": "Buenos Aires, Argentina",
  "home.meta.status": "Status",
  "home.meta.statusValue": "Building 02, Stack advisor",
  "home.work": "Work index",
  "home.notes": "Latest notes",
  "home.allNotes": "All notes",

  "work.title": "Work",
  "work.description": "An index of the tools I have designed and built.",
  "work.col.number": "No.",
  "work.col.name": "Name",
  "work.col.summary": "Summary",
  "work.col.stack": "Stack",
  "work.col.status": "Status",
  "work.col.year": "Year",
  "work.col.link": "Link",
  "work.status.published": "Published",
  "work.status.building": "In progress",
  "work.status.soon": "Coming soon",
  "work.kicker": "Work",
  "work.back": "Back to the index",
  "work.repo": "Repository",
  "work.demo.full": "Open the full demo",
  "work.demo.caption": "Demo running on fictional data. Anything you edit stays in your browser.",
  "work.demo.pending":
    "Screenshot pending. The demo will run on fictional data.",
  "work.demo.figure": "Fig.",
  "work.none": "Not set",

  "notes.title": "Notes",
  "notes.description": "Notes on project management, automation and design.",
  "notes.empty": "No notes published yet.",
  "notes.rss": "Subscribe via RSS",
  "notes.kicker": "Note",
  "notes.back": "Back to notes",
  "notes.draft": "Draft: only visible in development",

  "about.title": "About",
  "about.description":
    "Automation project manager and Systems student at the University of Buenos Aires, with a UX/UI background.",
  "about.p1":
    "I'm an automation project manager and a Systems student at the University of Buenos Aires. My background is in UX/UI design.",
  "about.p2":
    "I design and build tools for running software projects. The ones that are live or in progress are listed in the",
  "about.p2Link": "work index",
  "about.p3": "I live in Buenos Aires, Argentina.",
  "about.contact": "Contact",
  "about.email": "Email",

  "footer.rss": "RSS",
  "footer.source": "Source",

  "404.title": "Page not found",
  "404.body": "This page doesn't exist.",
  "404.home": "Go to the home page",
}

export const ui = { es, en }
export type UIKey = keyof typeof es
