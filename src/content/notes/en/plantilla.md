---
title: How to write a note
description: A reference template. One line that sums up the note; it shows in the list, the RSS feed and search results.
date: 2026-11-13
tags: [template]
draft: true
permalink: how-to-write-a-note
---

This note is a template. It has `draft: true`, so it never gets published: it only shows up when you run `bun run dev`.

## Creating a new note

1. Copy this file into `src/content/notes/en/` under a new name, such as `my-note.md`.
2. Put the Spanish version in `src/content/notes/es/` **under the same file name**. That name is the key that pairs the two languages.
3. Fill in the block at the top (between the `---` lines) and write the text below it.
4. When it's ready, delete the `draft: true` line in both files.

## Front matter fields

| Field | Required | What it does |
| --- | --- | --- |
| `title` | Yes | The note's title |
| `description` | Yes | A one-line summary |
| `date` | Yes | The date, as `YYYY-MM-DD` |
| `tags` | No | A list of topics, such as `[management, evm]` |
| `draft` | No | Set to `true` to keep the note unpublished |
| `permalink` | No | The note's address. Defaults to the file name |

## What you can write

Text with **bold**, *italics*, `inline code` and [links](https://docs.astro.build).

- Lists
- like this one

> Quotes.

```js
// Code blocks with syntax highlighting
const hours = 40
```

:::note
Callouts with `:::note`, `:::tip`, `:::warning` and `:::caution`.
:::
