import { glob } from "astro/loaders"
import { defineCollection } from "astro:content"
import { z } from "astro/zod"

const notes = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
    permalink: z.string().optional(),
  }),
})

const work = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/work" }),
  schema: ({ image }) => z.object({
    number: z.string(),
    name: z.string(),
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    // Grupo: actuales (índice principal), anteriores o ejercicios de formación.
    group: z.enum(["current", "earlier", "training"]).default("current"),
    status: z.enum(["published", "building", "research", "soon"]).optional(),
    // Número o texto ("2020–2022").
    year: z.union([z.number(), z.string()]).optional(),
    role: z.string().optional(),
    context: z.string().optional(),
    // Imágenes en src/assets/trabajos/, con texto alternativo.
    gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    link: z.url().optional(),
    // Qué es el link: repositorio, presentación o sitio. Cambia la etiqueta.
    linkType: z.enum(["repo", "deck", "site"]).default("repo"),
    demo: z.string().optional(),
    demoPending: z.boolean().optional(),
    permalink: z.string().optional(),
  }),
})

// Páginas de texto fijas (por ahora, "Sobre mí"). Misma regla: es/ y en/
// con el mismo nombre de archivo.
const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
})

export const collections = { notes, work, pages }
