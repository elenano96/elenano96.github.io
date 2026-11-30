import { readdirSync, readFileSync } from "node:fs"
import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import { satteri } from "@astrojs/markdown-satteri"
import {
  blockExpressiveCode,
  inlineExpressiveCode,
} from "./src/lib/expressive-code"
import { temmlMath } from "./src/lib/math"
import { calloutDirective } from "./src/lib/callout"
import { externalLinks } from "./src/lib/external-links"
import { headingNamespace } from "./src/lib/heading-namespace"
import { headingAnchors } from "./src/lib/heading-anchors"

// ¿Hay notas publicadas (sin `draft: true`)? Si no, las páginas de Notas
// quedan fuera del sitemap. Misma regla que hasPublishedNotes() en src/lib.
const hasNotes = ["es", "en"].some((lang) => {
  const dir = `./src/content/notes/${lang}`
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .some((file) => !/^draft:\s*true\s*$/m.test(readFileSync(`${dir}/${file}`, "utf8")))
})

export default defineConfig({
  site: "https://elenano96.github.io",
  trailingSlash: "always",
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: false },
  },
  compressHTML: true,
  prefetch: { prefetchAll: true },
  integrations: [
    sitemap({
      filter: (page) =>
        hasNotes || !/\/(notas|en\/notes)\/$/.test(new URL(page).pathname),
    }),
  ],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true, math: true },
      mdastPlugins: [calloutDirective, inlineExpressiveCode, temmlMath],
      hastPlugins: [
        externalLinks,
        blockExpressiveCode,
        headingNamespace,
        headingAnchors,
      ],
    }),
  },
})
