## Where frames live

Three pages under `frames/`, nothing else:

- `app/` is the product as decided: one frame per screen, grouped by <who uses it | surface> (`<group>/`, `<group>/`), plain names, linked so it clicks through. States of a screen are `--` siblings (`checkout--empty`). It matches the shipped code, except the frames listed under To build in `Questions` below, which are decided and not built yet. A new proposal starts from the `app/` frame it changes.
- `system/` is the design system, live: `tokens` and one sheet per component family. `DESIGN.md` at the repo root is its document.
- `explore/<question>/` holds the takes on one open question, and only while it is open. Takes are temporary: when one wins it is redrawn into `app/` and the question's page is deleted, losers included. Git and the ticket keep the record.

Only `canvas.json`, `AGENTS.md`, `CLAUDE.md`, `frames/` and `shared/` sync. Notes and records live in this file; images and fonts in `shared/assets/`; screenshots and scratch files outside `design/`.

## Names and placement

- A take is `<subject>-<take>`, where `<take>` says the idea in a word or two (`settings-ledger`). Only a state carries `--` (`settings-ledger--empty`).
- Inside a question, rounds go across and takes go down: round one is the first column, each later round the next column `1600` to the right, takes in a column stacked at `y + h + 120`.
- Several screens that are not competing (a flow, states of one screen) share one `y` and step by `x + 1600`.
- Write `w` and `h` in `frame.json` before the frame exists; heights are measured, not guessed.

## Shared

| Path | What lives there |
| --- | --- |
| `shared/tokens.css` | Every value. Written by the product's `design:sync` once the product has UI code; edit it in the product then. |
| `shared/system/ui/` | The primitives, vendored from shadcn and restyled. Synced from the product once it has them. |
| `shared/ui/<product>/` | The product's own components, reached from `app/` or from more than one question. |
| `shared/ui/explore/<question>/` | Code shared by takes of one question. Deleted with the question. A take's own code sits beside its `frame.tsx`. |

Import by the design-root path from anywhere: `import { cn } from "shared/lib/utils"`.

## Brief

<What the product does, for whom, in one sentence.>

### The core screen

<The screen where the product's main thing happens, and the one thing it must make its user believe or do.>

- Size: <1440x900 | 390x844 | ...>
- Base palette: <dark | light>; the other is the second palette.
- Languages: <...>

### Design system

<None yet: derived from the first winner. | Governed by <name>, source at <path or package>; system/ mirrors it.>

### Copy

<Real names, real data, real labels the takes use. Enough for a screen to read as the product.>

### References

<Sites and apps the user likes for this product, each with what to take from it.>

### Not here

<Things that are fine elsewhere but wrong for this product, verbatim with a date.>

## Questions

Audited at: <commit sha, or none>

### Open

| Question | Ticket | Round | Where it stands |
| --- | --- | --- | --- |

### To build

| App frames | Ticket | Decided | What changed |
| --- | --- | --- | --- |
