---
number: "03"
name: Apacheta
summary: Offline voice assistant for rural schools in the Puna region.
stack: [Raspberry Pi 5, Whisper, Piper, Kiwix, Kolibri]
status: research
year: 2026
role: research · concept definition
link: https://claude.ai/artifact/WDD7xzWjB914QVfXJDMngw
linkType: deck
permalink: apacheta
---

An apacheta is a cairn by the side of an Andean path: every traveller who passes adds a stone.

## The idea

In many rural schools in the Puna, the high plateau of northwest Argentina, the teacher can only make it in a few days a week, and children of different grades share one classroom. Apacheta is a box that listens to spoken questions and answers them with no internet connection, drawing on libraries of knowledge that matter for life there: building with adobe, high-altitude farming, water and energy, practical trades, and the core curriculum.

To picture it: something like a voice assistant such as Alexa, but one that works offline and doesn't depend on any company. It's an early idea, and its shape may change.

It doesn't replace the teacher. The teacher sets the topics, the schedule and the limits, and reviews every session.

## How it would work

1. **Listen.** Someone asks a question out loud, as if talking to a person.
2. **Transcribe.** Speech becomes text, on the device.
3. **Look it up.** A small language model answers only from curated libraries.
4. **Answer.** The text becomes speech again, also on the device.
5. **Log.** Every session is saved for the teacher to review.

It runs on a solar panel and a battery. No cloud, no internet, no third-party accounts.

## Principles

- **Offline first.** Updates arrive on a USB stick.
- **Free software.** No licences, no third-party services.
- **Built to last.** Designed for sub-zero cold, dust and altitude.
- **Auditable.** Every answer is logged and traced back to its source. If something isn't in the library, the answer is "I don't know, ask your teacher."

## Before building anything

OLPC ran into trouble with maintenance, training and support; Uruguay's Plan Ceibal worked because of the ecosystem that kept it going. So the first questions aren't technical: who maintains it, who teaches with it, and who fixes it.

## Status

This is an idea being explored. The hardware is a shortlist, and all of it still needs testing. The full slide deck, which I keep updating, is linked above. The first step is a test bench on a regular PC: run all the software locally and measure the quality of the answers before building a prototype.
