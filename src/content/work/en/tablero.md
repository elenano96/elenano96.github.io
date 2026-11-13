---
number: "01"
name: Project management dashboard
summary: A web dashboard that uses earned value (EVM) metrics to track progress, hours and variance on automation projects.
stack: [HTML, CSS, JavaScript]
status: published
year: 2026
permalink: project-management-dashboard
demoPending: true
# To embed the demo: copy the HTML to public/demos/tablero/index.html,
# remove "demoPending" and add:  demo: /demos/tablero/index.html
# Sections still to be written (see PENDIENTES.md): "What I learned".
---

## Problem

To keep an automation project on track I need three things in view at once: how far along it is, how many hours it has used, and how far it has drifted from the plan. A percent-complete figure can't do that alone. It says nothing about whether the progress came on time or what it cost in hours.

## Decisions

- **Earned value as the foundation.** The dashboard never shows percent complete in isolation. It sets progress against the plan and against the hours spent.
- **Fictional data in the demo.** Nothing published on this site comes from real projects or real clients.

## What it measures

Earned value compares three series: what was planned, what got done, and what was spent. The variances and indices follow from those.

| Metric | How it's calculated | The question it answers |
| --- | --- | --- |
| Planned value (PV) | Work scheduled to date | How much should be done? |
| Earned value (EV) | Work completed, measured against the plan | How much is done? |
| Actual cost (AC) | Hours spent | What did it take to get here? |
| Schedule variance (SV) | EV − PV | Am I ahead or behind? |
| Cost variance (CV) | EV − AC | Did I spend more or less than planned? |
| SPI and CPI | EV / PV and EV / AC | How efficiently is the project moving? |

## Stack

HTML, CSS and JavaScript.
