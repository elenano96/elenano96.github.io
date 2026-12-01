import { getCollection, type CollectionEntry } from "astro:content"
import { SITE } from "@/consts"
import type { Lang } from "@/i18n"

export const pageTitle = (title: string) => `${title} | ${SITE.name}`

// Modelo bilingüe: carpetas por idioma. Un archivo en
// src/content/<colección>/es/<clave>.md se empareja con
// src/content/<colección>/en/<clave>.md por tener la misma <clave>.

type Entry = CollectionEntry<"work"> | CollectionEntry<"notes">

export const entryLang = (entry: Entry) => entry.id.split("/")[0] as Lang
export const entryKey = (entry: Entry) =>
  entry.id.split("/").slice(1).join("/")
/** Slug de URL: el campo `permalink` si existe, si no la clave. */
export const entrySlug = (entry: Entry) =>
  entry.data.permalink ?? entryKey(entry)

type WorkGroup = CollectionEntry<"work">["data"]["group"]

/** Trabajos de un idioma. Con `group`, solo los de ese grupo. */
export async function getWork(lang: Lang, group?: WorkGroup) {
  const all = await getCollection("work")
  return all
    .filter((entry) => entryLang(entry) === lang)
    .filter((entry) => !group || entry.data.group === group)
    .sort((a, b) => a.data.number.localeCompare(b.data.number))
}

/** Notas publicadas. Los borradores (`draft: true`) solo se ven con `dev`. */
export async function getNotes(lang: Lang) {
  const all = await getCollection(
    "notes",
    ({ data }) => import.meta.env.DEV || !data.draft,
  )
  return all
    .filter((entry) => entryLang(entry) === lang)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

/**
 * ¿Hay al menos una nota publicada (sin `draft`) en este idioma?
 * Mientras no haya, la sección Notas no aparece en el menú, el inicio ni el pie.
 */
export async function hasPublishedNotes(lang: Lang) {
  const all = await getCollection("notes", ({ data }) => !data.draft)
  return all.some((entry) => entryLang(entry) === lang)
}

/** Busca la misma pieza en otro idioma (misma clave). */
export function findTranslation<T extends Entry>(
  entry: T,
  candidates: T[],
): T | undefined {
  return candidates.find((other) => entryKey(other) === entryKey(entry))
}

const otherOf = (lang: Lang): Lang => (lang === "es" ? "en" : "es")

/** Rutas estáticas de trabajos para un idioma, con su traducción. */
export async function workPaths(lang: Lang) {
  const [entries, others] = await Promise.all([
    getWork(lang),
    getWork(otherOf(lang)),
  ])
  return entries.map((entry) => ({
    params: { slug: entrySlug(entry) },
    props: { entry, translation: findTranslation(entry, others) },
  }))
}

/** Rutas estáticas de notas para un idioma, con su traducción. */
export async function notePaths(lang: Lang) {
  const [entries, others] = await Promise.all([
    getNotes(lang),
    getNotes(otherOf(lang)),
  ])
  return entries.map((entry) => ({
    params: { slug: entrySlug(entry) },
    props: { entry, translation: findTranslation(entry, others) },
  }))
}
