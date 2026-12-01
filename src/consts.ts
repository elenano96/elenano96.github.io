// Datos del sitio que no dependen del idioma.
// `github` y `repo` en null ocultan esos links del sitio.
// Mientras se recupera la cuenta original no se muestra la cuenta temporal.
export const SITE: {
  name: string
  github: string | null
  linkedin: string
  email: string
  repo: string | null
} = {
  name: "Elena Miranda",
  github: null, // "https://github.com/elenano96"
  linkedin: "https://www.linkedin.com/in/miranda-maria-elena/",
  email: "lenumiranda@gmail.com",
  repo: null, // "https://github.com/elenano96/elenano96.github.io"
}
