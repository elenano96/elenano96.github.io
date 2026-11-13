---
title: Cómo escribir una nota
description: Plantilla de referencia. Una línea que resuma la nota; se usa en el listado, en el RSS y en buscadores.
date: 2026-11-13
tags: [plantilla]
draft: true
permalink: como-escribir-una-nota
---

Esta nota es una plantilla. Tiene `draft: true`, así que no se publica: solo se ve con `bun run dev`.

## Para crear una nota nueva

1. Copiá este archivo dentro de `src/content/notes/es/` con otro nombre, por ejemplo `mi-nota.md`.
2. Copiá también la versión en inglés a `src/content/notes/en/` **con el mismo nombre de archivo**. Ese nombre es la clave que empareja los dos idiomas.
3. Completá el bloque de arriba (entre las líneas `---`) y escribí el texto debajo.
4. Cuando esté lista, borrá la línea `draft: true` en los dos archivos.

## Campos del encabezado

| Campo | Obligatorio | Para qué sirve |
| --- | --- | --- |
| `title` | Sí | Título de la nota |
| `description` | Sí | Resumen de una línea |
| `date` | Sí | Fecha, en formato `AAAA-MM-DD` |
| `tags` | No | Lista de temas, por ejemplo `[gestión, evm]` |
| `draft` | No | Con `true`, la nota no se publica |
| `permalink` | No | Dirección de la nota. Si falta, se usa el nombre del archivo |

## Qué se puede escribir

Texto con **negrita**, *cursiva*, `código en línea` y [links](https://docs.astro.build).

- Listas
- como esta

> Citas.

```js
// Bloques de código con resaltado
const horas = 40
```

:::note
Avisos con `:::note`, `:::tip`, `:::warning` y `:::caution`.
:::
