// Genera las imágenes para compartir (public/og-es.png y public/og-en.png)
// con la misma tipografía y colores del sitio.
// Uso: bun run build && bun run preview   (en otra terminal)
//      node scripts/og.mjs
// Requiere Playwright (npx playwright install chromium).
import { chromium } from "playwright"

const base = process.argv[2] ?? "http://localhost:4321"
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })

for (const [lang, path] of [
  ["es", "/"],
  ["en", "/en/"],
]) {
  await page.goto(base + path, { waitUntil: "networkidle" })
  await page.evaluate(() => {
    document.documentElement.dataset.theme = "light"
    for (const el of document.querySelectorAll("header, footer, section"))
      el.remove()
    // Solo nombre y bajada: el párrafo largo y la línea de contacto no entran.
    for (const el of document.querySelectorAll("[data-lede], [data-links]"))
      el.remove()
    const lede = document.querySelector("home-statement p")
    const statement = document.querySelector("home-statement")
    statement.style.padding = "56px 0"
    statement.style.minHeight = "630px"
    statement.style.alignContent = "space-between"
    statement.style.boxSizing = "border-box"
    lede.style.fontSize = "34px"
    return document.fonts.ready
  })
  await page.screenshot({ path: `public/og-${lang}.png` })
}

await browser.close()
