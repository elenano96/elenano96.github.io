// Diccionario único de interfaz. Toda cadena visible que no venga de
// src/content/ vive acá, en ambos idiomas. Si agregás una clave en "es",
// TypeScript exige la misma clave en "en".

export const LOCALES = ["es", "en"] as const
export type Lang = (typeof LOCALES)[number]
export const DEFAULT_LANG: Lang = "es"

const es = {
  "site.description":
    "Gestión de proyectos y producto digital. Estudio la Licenciatura en Sistemas de Información en la UBA.",
  "site.skip": "Saltar al contenido",
  "site.locale": "es-AR",

  "nav.label": "Principal",
  "nav.work": "Trabajos",
  "nav.notes": "Notas",
  "nav.about": "Sobre mí",
  "nav.menu": "Menú",
  "nav.close": "Cerrar",

  "lang.label": "Idioma",
  "lang.es": "Español",
  "lang.en": "English",

  "theme.label": "Cambiar tema",
  "theme.toDark": "Oscuro",
  "theme.toLight": "Claro",

  "home.tagline": "Gestión de proyectos y producto digital.",
  "home.lede":
    "Desde 2018 trabajo en proyectos de software. Diseñé, desarrollé y gestioné sitios e intranets para clientes; después lideré proyectos de asistentes con IA para banca, integraciones para entidades financieras y automatización de procesos. Estudio la Licenciatura en Sistemas de Información en la UBA.",
  "home.location": "Buenos Aires",
  "home.work": "Índice de trabajos",
  "home.earlier": "Trabajos anteriores",
  "home.training": "Ejercicios de formación (UX/UI)",
  "home.contact": "Contacto",
  "home.notes": "Últimas notas",
  "home.allNotes": "Todas las notas",

  "work.title": "Trabajos",
  "work.description": "Herramientas que desarrollo y trabajos anteriores.",
  "work.col.number": "N.º",
  "work.col.name": "Nombre",
  "work.col.project": "Proyecto",
  "work.col.role": "Rol",
  "work.col.context": "Contexto",
  "work.col.summary": "Resumen",
  "work.col.stack": "Stack",
  "work.col.status": "Estado",
  "work.col.year": "Año",
  "work.col.link": "Link",
  "work.status.published": "Publicado",
  "work.status.building": "En desarrollo",
  "work.status.research": "En investigación",
  "work.status.soon": "Próximamente",
  "work.kicker": "Trabajo",
  "work.back": "Volver al índice",
  "work.prev": "Anterior",
  "work.next": "Siguiente",
  "work.link.repo": "Repositorio",
  "work.link.deck": "Presentación",
  "work.link.site": "Sitio",
  "work.demo.full": "Abrir la demo completa",
  "work.demo.caption": "Demo con datos ficticios. Lo que edites queda solo en tu navegador.",
  "work.demo.pending":
    "Captura pendiente. La demo se publica con datos ficticios.",
  "work.demo.figure": "Fig.",
  "work.none": "Sin definir",
  "work.gallery": "Galería",

  "notes.title": "Notas",
  "notes.description": "Notas sobre gestión de proyectos, automatización y diseño.",
  "notes.empty": "Todavía no hay notas publicadas.",
  "notes.rss": "Suscribirse por RSS",
  "notes.kicker": "Nota",
  "notes.back": "Volver a notas",
  "notes.draft": "Borrador: solo visible en desarrollo",

  "about.title": "Sobre mí",
  "about.description":
    "Gestión de proyectos y producto digital. Estudio la Licenciatura en Sistemas de Información en la UBA.",
  "about.photoAlt": "Elena Miranda con una notebook, sobre fondo blanco.",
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
    "Project and digital product management. I'm studying Information Systems at the University of Buenos Aires (UBA).",
  "site.skip": "Skip to content",
  "site.locale": "en",

  "nav.label": "Main",
  "nav.work": "Work",
  "nav.notes": "Notes",
  "nav.about": "About",
  "nav.menu": "Menu",
  "nav.close": "Close",

  "lang.label": "Language",
  "lang.es": "Español",
  "lang.en": "English",

  "theme.label": "Switch theme",
  "theme.toDark": "Dark",
  "theme.toLight": "Light",

  "home.tagline": "Project and digital product management.",
  "home.lede":
    "I've worked on software projects since 2018. I designed, built and managed websites and intranets for clients, then led AI assistant projects for banking, integrations for financial institutions and process automation. I'm studying Information Systems at the University of Buenos Aires (UBA).",
  "home.location": "Buenos Aires",
  "home.work": "Work index",
  "home.earlier": "Earlier work",
  "home.training": "Training exercises (UX/UI)",
  "home.contact": "Contact",
  "home.notes": "Latest notes",
  "home.allNotes": "All notes",

  "work.title": "Work",
  "work.description": "Tools I build and earlier work.",
  "work.col.number": "No.",
  "work.col.name": "Name",
  "work.col.project": "Project",
  "work.col.role": "Role",
  "work.col.context": "Context",
  "work.col.summary": "Summary",
  "work.col.stack": "Stack",
  "work.col.status": "Status",
  "work.col.year": "Year",
  "work.col.link": "Link",
  "work.status.published": "Published",
  "work.status.building": "In progress",
  "work.status.research": "Research",
  "work.status.soon": "Coming soon",
  "work.kicker": "Work",
  "work.back": "Back to the index",
  "work.prev": "Previous",
  "work.next": "Next",
  "work.link.repo": "Repository",
  "work.link.deck": "Slide deck",
  "work.link.site": "Website",
  "work.demo.full": "Open the full demo",
  "work.demo.caption": "Demo running on fictional data. Anything you edit stays in your browser.",
  "work.demo.pending":
    "Screenshot pending. The demo will run on fictional data.",
  "work.demo.figure": "Fig.",
  "work.none": "Not set",
  "work.gallery": "Gallery",

  "notes.title": "Notes",
  "notes.description": "Notes on project management, automation and design.",
  "notes.empty": "No notes published yet.",
  "notes.rss": "Subscribe via RSS",
  "notes.kicker": "Note",
  "notes.back": "Back to notes",
  "notes.draft": "Draft: only visible in development",

  "about.title": "About",
  "about.description":
    "Project and digital product management. I'm studying Information Systems at the University of Buenos Aires (UBA).",
  "about.photoAlt": "Elena Miranda holding a laptop against a white background.",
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
