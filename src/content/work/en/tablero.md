---
number: "01"
name: Project tracking dashboard
summary: A static page showing the roadmap, hours by stage and role, schedule variance and a RAID log. Open version of the tool I used to manage my project portfolio.
stack: [HTML, CSS, JavaScript, html2canvas]
status: published
year: 2026
role: design · development · metrics definition
link: https://github.com/lenumiranda/pm-dashboard-public
permalink: automation-pm-dashboard
demo: /demos/automation-pm-dashboard/
---

This is the open source version of the tool I designed and used to manage my portfolio of automation projects. The demo below runs on fictional data: four made-up retail and logistics accounts with nine projects between them.

## Problem

On an automation project, status tends to be scattered. The roadmap lives in a slide deck, the hours in an export from the timesheet tool, the risks in a spreadsheet, and the committed date in someone's head. I wanted to answer three questions about any project, fast:

- Are we on schedule against the planned end?
- How much of the estimated effort have we used, by stage and by role?
- What's blocking us, and who owns it?

## Decisions

- **A single static page.** No build step, no backend, nothing to install: open `index.html` and it runs. It can be hosted for free and adapted by editing plain JavaScript.
- **No network calls.** A Content-Security-Policy blocks them. Anything you edit stays in your own browser.
- **The planned end is a baseline.** You set it once; changing it requires a reason, and every change goes into a history.
- **Hours and roles come from the data file**, not the interface. What you edit on screen is what the PM decides: roadmap, progress, comments, RAID.
- **A weekly portfolio view that exports to PNG**, ready to drop into a status report.
- **Configurable thresholds.** Traffic-light cutoffs, stages and holidays live in a config file.

## What it measures

| Metric | How it's calculated | What it's for |
| --- | --- | --- |
| Hours burn | Hours spent / hours estimated, by stage, by role and overall | Seeing where the effort is going |
| Roadmap progress | Working days elapsed / total working days | Measures time elapsed, not work done |
| Manual progress | A percentage entered by hand for each stage | Checking it against time and hours |
| Schedule variance | Estimated end − planned end, in days and as a % | Knowing how far the date has slipped |
| Scope changes | Number of change items in the RAID log and their impact in days | Explaining where the slip comes from |

From these, each project gets a schedule status: on track, at risk or behind. It's marked behind when the variance crosses the threshold, or when there's an open issue or a blocked stage.

The key reading is hours burn against roadmap progress for the same stage. If hours run well ahead of time elapsed, that stage will probably need more hours than estimated.

## Results

It replaced the manual tracking spreadsheets for a portfolio of five corporate accounts and was used for weekly reporting to clients and management.

## Stack

HTML, CSS and plain JavaScript, no frameworks. html2canvas for image export. Hosted on GitHub Pages.
