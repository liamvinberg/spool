---
name: loom
description: Design a product on a spool canvas. Use to start a project's design/ folder, explore takes on a screen with designer agents, grow the design system, adopt a winning take into app/, or audit app/ against the code. Implementing a decided design in product code is ordinary coding, outside loom.
---

# loom

A method for designing a product on a [spool](https://spool.page) canvas. The canvas holds three things, and every stage below keeps them true:

- `app/` is the product as decided: one frame per screen, linked so it clicks through. Shipped code wins over it; a screen decided but not yet built is marked **to build**.
- `system/` is the design system, live: tokens and primitives, each drawn on a sheet.
- `explore/<question>/` holds **takes** on one open question. Always temporary: when a take wins, it moves into `app/` and the question's page is deleted, losers included.

The full rules for the folders, names and placement live in the project's `design/AGENTS.md`, written by init from [`templates/agents-section.md`](templates/agents-section.md). Read it and run `spool skill` (or the CLI `design/AGENTS.md` names) before any stage: `spool skill` is the contract for the medium.

## Pick the stage

The stages are a menu, never a pipeline. Pick from the repo's state and the ask, and run only that one.

| State or ask | Stage |
| --- | --- |
| no `design/` folder, or `design/AGENTS.md` without a `Brief` | [init](init.md) |
| "explore", "try", "takes on", "what could X look like", "more" | [explore](explore.md) |
| "go with", "adopt", "pick" a take | [adopt](adopt.md), which runs [system](system.md) first when `system/` is empty |
| "is app up to date", "audit", and the first step of every explore | [audit](audit.md) |

Asking to explore is asking for designer agents: explore spawns them without a second confirmation. No other stage spawns agents.

## Taste

Two layers, both read before drawing or judging anything:

- **Global taste**: the user's global instructions (`CLAUDE.md`, `AGENTS.md`) may hold a line starting `loom taste:` listing files. Read every one. The file marked `(rejections)` is where global reasons land.
- **Project taste**: the `Brief` in `design/AGENTS.md`, its `Not here` list included.

When the user gives a reason for rejecting a take, write it down verbatim with the date and project: in the rejections file when it is about design anywhere, in the `Brief`'s `Not here` when it is about this product. When the reason does not say which, ask that one question. A deleted take with no reason given steers the next round only, and is never written down as taste.

## Ledger

`Questions` in `design/AGENTS.md` is the one record of where design stands: every open question with its ticket and round, every decided screen still to build, and the commit the last audit checked. Each stage that changes where something stands rewrites its row.

## What travels

spool syncs only `canvas.json`, `AGENTS.md`, `CLAUDE.md`, `frames/` and `shared/` inside `design/`. Everything loom writes lives there: notes and records as sections of `design/AGENTS.md`, images and fonts under `shared/assets/`, a take's code beside its `frame.tsx`. Screenshots, captures and scratch files go to your scratchpad or `design/.spool/` (spool's own), never loose in `design/`.
