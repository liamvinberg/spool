---
name: spool-design
description: Design on a spool canvas. Use to explore takes on a screen or a product's look with designer agents (design, prototype, try variations), adopt a winner into app/, grow the design system, audit the canvas against the code, or set up a project's design/ folder.
---

# spool-design

A method for designing a product on a spool canvas. Run `spool skill` and read the project's `design/AGENTS.md` before any stage: the skill is the contract for the medium, the file is this project's rules.

The canvas holds three pages, and every stage keeps them true:

- `app/` is the product as decided: one frame per screen, linked so it clicks through. Shipped code wins over it; a screen decided but not yet built is marked **to build**.
- `system/` is the design system, live: tokens and primitives, each drawn on a sheet.
- `explore/<question>/` holds **takes** on one open question. Always temporary: when a take wins, it moves into `app/` the same turn and the question's page is deleted, losers included.

`design/AGENTS.md` holds the project's copy of these rules (pages, names, placement, `shared/`), written by init from [`templates/agents-section.md`](templates/agents-section.md), plus its `Brief` and `Questions`. It travels with the team, so a teammate's agent keeps the rules without this skill. Where an older file there says otherwise about when a take moves, the stages here win and [audit](audit.md) rewrites the file to match.

## Pick the stage

The stages are a menu, never a pipeline. Pick from the repo's state and the ask, and run only that one.

| State or ask | Stage |
| --- | --- |
| no `design/` folder, or `design/AGENTS.md` without a `Brief` | [init](init.md) |
| "design", "explore", "try", "takes on", "variations", "what could X look like", "more" | [explore](explore.md) |
| "go with", "adopt", "pick" a take | [adopt](adopt.md), which runs [system](system.md) first when `system/` is empty |
| "is app up to date", "audit", "clean up", and the first step of every explore | [audit](audit.md) |

Asking to explore is asking for designer agents: explore spawns them without a second confirmation. No other stage spawns agents.

## Taste

Two layers, both read before drawing or judging anything:

- **Personal taste**: `~/.config/spool/taste.md`, when it exists.
- **Project taste**: the `Brief` in `design/AGENTS.md`, its `Not here` list included.

When the user gives a reason for rejecting a take, write it down verbatim with the date and project: in the taste file when it is about design anywhere (create the file with the first one), in `Not here` when it is about this product. When the reason does not say which, ask that one question. A take deleted with no reason given steers the next round only.

## Ledger

`Questions` in `design/AGENTS.md` is the one record of where design stands: one row per open question and per decided screen still to build, and the commit the last audit checked. A row is one line, a pointer: the question, its kind, its ticket, where it stands. The story of a decision lives in its ticket. Each stage that changes where something stands rewrites its row.

## Where files go

Everything this skill writes stays inside what travels (`spool skill team`): records as sections of `design/AGENTS.md`, images and fonts under `shared/assets/`, a take's code beside its `frame.tsx`. Screenshots, captures and scratch files go to your scratchpad, outside `design/`.
