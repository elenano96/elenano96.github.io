import { DEFAULT_LANG, type Lang, ui, type UIKey } from "./ui"

export { DEFAULT_LANG, LOCALES, type Lang, type UIKey } from "./ui"

/** Devuelve la función de traducción para un idioma. */
export const useT = (lang: Lang) => (key: UIKey) => ui[lang][key]

export const otherLang = (lang: Lang): Lang => (lang === "es" ? "en" : "es")

/** Segmentos de URL por sección y por idioma. */
export const ROUTES = {
  home: { es: "", en: "" },
  work: { es: "trabajos", en: "work" },
  notes: { es: "notas", en: "notes" },
  about: { es: "sobre-mi", en: "about" },
} as const
export type Route = keyof typeof ROUTES

const base = import.meta.env.BASE_URL.replace(/\/$/, "")

/** Antepone el `base` del sitio a una ruta absoluta ("/algo"). */
export const withBase = (path: string) => `${base}${path}`

/**
 * URL interna de una sección (y opcionalmente de una pieza dentro de ella).
 * Español sin prefijo, inglés bajo /en/. Siempre con barra final.
 */
export function href(lang: Lang, route: Route, slug?: string): string {
  const parts = [
    lang === DEFAULT_LANG ? "" : lang,
    ROUTES[route][lang],
    slug ?? "",
  ].filter(Boolean)
  return withBase(parts.length ? `/${parts.join("/")}/` : "/")
}

export const rssHref = (lang: Lang) =>
  withBase(lang === DEFAULT_LANG ? "/rss.xml" : `/${lang}/rss.xml`)
