import rss from "@astrojs/rss"
import type { APIContext } from "astro"
import { SITE } from "@/consts"
import { href, useT, type Lang } from "@/i18n"
import { entrySlug, getNotes } from "@/lib/content"

/** Feed RSS de las notas de un idioma. */
export async function feed(lang: Lang, context: APIContext) {
  const t = useT(lang)
  const notes = await getNotes(lang)
  return rss({
    title: `${SITE.name} / ${t("notes.title")}`,
    description: t("notes.description"),
    site: new URL(href(lang, "home"), context.site),
    customData: `<language>${t("site.locale")}</language>`,
    items: notes
      .filter((note) => !note.data.draft)
      .map((note) => ({
        title: note.data.title,
        description: note.data.description,
        pubDate: note.data.date,
        link: href(lang, "notes", entrySlug(note)),
      })),
  })
}
