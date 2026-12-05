<!-- ===== SKILL.md ===== -->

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


<!-- ===== explore.md ===== -->

# explore

Rounds of takes on one question, until one clicks for the user. They steer by deleting and by commenting: whatever is still on the question's page when they say "more" is a **keeper**, and the comments on a take (`spool comments`, on a team project) are its notes for the next round.

## Before the first round

1. Run [audit](audit.md)'s quick check, so takes start from the product as it is.
2. Name the **question** in kebab case (`settings`, `inbox-triage`): a page at `design/frames/explore/<question>/`. One question per page. Add its row to `Questions` in `design/AGENTS.md`, with the ticket when there is one.
3. Fix the **kind** and the **unit**:
   - **screen**: how one working screen works. The unit is that screen at the target size, by default the brief's core screen, built on `system/` when it has sheets. A landing hero is the unit only when the product is a site.
   - **look**: the product's identity: colour, type, shape, motion and voice. The unit is the brief's core screen alone, with no sheets beside it, since the look is judged where the product lives. Each take carries its own tokens in its own folder; the winner seeds [system](system.md).

   Either way a take is playable: real copy, real interactions, motion on every state change, the states a person reaches by using it.

## A round

1. **Slots.** Each designer agent gets a **lens** of the question's kind from [lenses.md](lenses.md), and draws two takes.
   - Round one: 4 agents, each on a different lens that fits the product. A number from the user (`explore 12`) sets the takes in the round; agents are half of it, rounded up.
   - Later rounds, from the keepers: one agent per keeper (up to three) pushing it further with its comments, one agent mixing two keepers when there are at least two, and one wildcard agent on a lens not used yet. When everything was deleted, run round one again on lenses not used yet.
   - A keeper the user wants tuned rather than redrawn ("close, just tweak it", a comment naming a value) gets no agent: declare knobs on its 3 to 8 values that need taste (`spool skill knobs`) and hand it back to be dragged.
2. **Spawn.** All agents in one message, on the strongest model the harness has, at high effort. Each prompt is [designer.md](designer.md) with its slot filled. Write only the slot; the brief, taste and system are files the designer reads.
3. **Judge** when every agent has reported. For every take: `spool check`, `spool shot`, read the shot. Send back a take that fails to boot, breaks a taste rule, carries placeholder copy, or repeats another take's idea or look, with the reason in one line.
4. **Lay out** per `design/AGENTS.md`. Write `x` and `y` into each `frame.json`.
5. **Hand over**: each take's shot where the user reads your reply, with its name and its bet in one line; the one or two you would open first and why; then: "delete what doesn't work, comment on what's close, and say more, or name a winner." Update the question's round in `Questions`.

Done when every take of the round boots, passes the judge, sits in its place, and is in the hand-over.

The rounds end when the user names a winner: run [adopt](adopt.md). A question tied to a ticket may stay open for weeks; it stays until it is decided or the user retires it.


<!-- ===== designer.md ===== -->

# Designer brief

The prompt every explore agent gets, with the slot at the bottom filled in.

---

You are a product designer drawing two takes on one question, as live frames on a spool canvas. Someone with strong taste will open and play them, and keep the few that click.

Read first, in order:

1. `spool skill`, then its topics `frames`, `styling`, `flows` and `knobs`. It is the contract for the medium; where this brief and the skill disagree on mechanics, the skill wins.
2. `design/AGENTS.md`: where frames live, how they are named, and its `Brief`: what the product is, the core screen, the copy, `Not here`.
3. The taste file in the slot. Its rules are gates.
4. For a **screen** question, when `design/frames/system/` has sheets: `DESIGN.md` and the sheets. Every take is then built from `shared/tokens.css` and the primitives in `shared/system/ui/`, and your freedom is in layout, composition, interaction and motion. For a **look** question, or when there is no system yet, each take carries its own tokens and look in its own folder.

Your **lens** is where you start thinking. For a screen question the look is yours to choose; for a look question the look is the whole bet. Make the two takes different bets from the same lens: if a person could mistake one for a restyle of the other, replace one.

Each take:

- is the unit in the slot, at the size in the slot, and playable: every control does something, every state change moves, the states a person reaches by using it are reachable;
- uses the brief's real copy and real-looking data, in the product's language;
- is named `<subject>-<take>`, where `<take>` says its idea in one or two words (`settings-ledger`, `settings-one-key`);
- declares knobs for its 3 to 8 values that need taste, so the user can tune a keeper by hand;
- has a `frame.json` holding only `w` and `h`;
- keeps its code beside its `frame.tsx`. Every file you write sits inside your own two frame folders.

Before reporting, run `spool check` and `spool shot` on both takes, read each shot, and fix what you see.

Report in four lines: each frame's name and its bet in one sentence, then anything `spool skill` left unclear or broken, quoted.

## Slot

```
question: design/frames/explore/<question>/   (kind: screen | look)
unit:     <screen> at <w>x<h>
lens:     <lens and its one-line prompt>        (or: push <keeper> further, its comments: <...> / mix <a> and <b> / wildcard)
taste:    ~/.config/spool/taste.md, or none
round:    <n>; takes already on the page: <names>
```


<!-- ===== lenses.md ===== -->

# Lenses

Starting points for explore agents. A lens says what a take starts from, so agents on different lenses land in different places. Pick the ones that fit the product and the question's kind; skip a lens that makes no sense for it.

## Screen

How the screen works. The look stays each designer's own.

| Lens | Start from |
| --- | --- |
| all day | Someone lives in this screen eight hours a day. What stops wearing on them? |
| first minute | A stranger opens it for the first time and gets it in under a minute. |
| content first | The data is the interface. Chrome shrinks until the content carries the screen. |
| one gesture | The whole screen is built around one interaction that feels great: a drag, a scrub, a hold. |
| keyboard | Every action is a key away. The power user's screen. |
| calm | The least on screen that still does the whole job. |
| dense | Everything a pro wants at once, and it still reads at a glance. |
| best in class | Three real apps in this category (Mobbin when connected, else the web): what they get right, done better. |
| next action | The screen always says what to do next, and doing it is one step. |
| in place | Everything edits where it sits. No forms, no modes. |
| timeline | Time is the main axis. |
| space | Things have places. You move through the screen as through a room or a map. |
| type only | Hierarchy from type and spacing alone, almost no boxes or lines. |
| colour means | Colour appears only where it carries meaning. |
| alive | Every state change moves and every wait is filled. Optimistic by default. |
| thumb | Designed for one hand on a phone first, then let out to the desktop. |
| glance | Readable from across the room in two seconds. |
| conversation | The product as a back-and-forth, with the input at its centre. |
| overview | The whole at once, detail on demand without losing the whole. |
| delight | One moment of play that makes someone show a friend. |
| against the grain | What the category's leader would never ship, done well. |
| progress | The screen shows how far along you are and makes the next step feel close. |

## Look

Where the identity comes from: colour, type, shape, motion and voice, drawn on the core screen.

| Lens | Start from |
| --- | --- |
| references | Two references from the brief, crossed into one look neither has. |
| material | A physical material the product would be made of: paper, anodised metal, felt, glass, enamel. |
| the user's world | The objects and places of the user's working day, and the marks their trade already trusts. |
| one typeface | A typeface with a strong character carries the identity; everything else gets out of its way. |
| one colour | One hue, used with discipline, is the brand. |
| signature | One element a stranger would remember and draw from memory. |
| voice first | How the product talks, then the look that sounds like it. |
| quiet | The least decoration that is still unmistakably this product. |
| against the category | What the category's look never is, done with the same seriousness. |
| warmth | The product as a friendly person in the room: soft, human, never cute. |


<!-- ===== adopt.md ===== -->

# adopt

The user names a winning take. It becomes part of the product as decided, and the question is closed, the same turn.

1. **Delete the losers**: every other take on the question's page, their states, and their code. Ask nothing about them.
2. **System.** When `design/frames/system/` is empty, run [system](system.md) on the winner first. Otherwise grow the system with whatever the winner needs that it lacks (system.md, "Growing it").
3. **Into `app/`.** Redraw the winner on the shared tokens and primitives as the `app/` screen it decides: replacing the frame it changes, or as a new frame in its group. Parts that more than one screen reaches move to `shared/ui/<product>/`. Fix the links so it clicks through with its neighbours.
4. **Close the question.** Delete `design/frames/explore/<question>/` and its `shared/ui/explore/<question>/`. Rewrite its row in `Questions`: to build, the `app/` frames it changed, the ticket, today's date.
5. **Hand off.** Write the note an implementing session needs, in your reply: which `app/` frames changed, which shared files and tokens to port and where they map in the product's code, and the `DESIGN.md` sections that apply. When a ticket is linked, offer to post the note there.
6. **Sweep.** Run [audit](audit.md) steps 3 and 4 over the rest of `explore/`, and report what they found.

Done when `spool check` passes, `spool flows` reports no missing targets, the explore page is gone, and the row says to build.

A frame marked to build is ahead of the code on purpose. [audit](audit.md) leaves it alone until the code matches, then removes its row.


<!-- ===== audit.md ===== -->

# audit

Keeps `design/` honest: `app/` matches the product, `system/` matches the code's system, and nothing temporary settles into sediment. Shipped code wins, except over a frame marked to build.

A question's **last save** is the newest change to any file in its page or its `shared/ui/explore/<question>/`: on a team project, the newest row of `spool history` for its most recently modified file; otherwise `git log -1 --date=short` on its folders.

## Quick check

The first step of every explore, and enough on its own most days.

1. When the product has a `design:sync` script, run it with `--check`.
2. Compare the product's UI code against the commit recorded as `Audited at` in `Questions` in `design/AGENTS.md`: `git diff --stat <sha> HEAD -- <the product's UI folders>`.

Clean sync and no UI change: say so in one line and stop. Anything else: run the full audit.

## Full audit

A question whose last save is under an hour old belongs to a session still drawing: leave it alone and list it as skipped.

1. **Scripts.** When the product has UI code but no `design:sync`, fit [`templates/design-sync.ts`](templates/design-sync.ts) and [`templates/design-lint.ts`](templates/design-lint.ts) to it (the config block at the top of each), add `design:sync` and `design:lint` to its `package.json`, and add `design:lint` to its check script. Then run `design:sync`, so tokens and primitives come from the code and never by hand.
2. **App parity.** For every frame under `design/frames/app/`, find the code that draws the same surface and read it: structure, copy, sizes, tokens, motion. Drift is any difference a person would see. Redraw drifted frames from the code, in the shared file when one exists, so every take that reaches it inherits the fix. Delete a frame whose surface no longer ships. For a frame marked to build: when the code now matches it, remove its row; otherwise leave it.
3. **Questions.** For every page under `design/frames/explore/`, read its row and ticket and find its last save. Act on the first case that fits:
   - **empty** (no frames): delete the page and its row;
   - **decided** (its row or ticket names a winner): run [adopt](adopt.md) steps 1, 3 and 4 for it now, so the winner stands in `app/` marked to build, or is already built and its row goes;
   - **open and moving** (ticket in progress, or a save in the last two weeks): leave it;
   - **built on drifted ground** (an `app/` screen it starts from was redrawn in step 2): leave it and flag it;
   - **open and stale**: keep it and list it with a one-line summary for the user to argue further or retire.
4. **Orphans.** From every remaining `frame.tsx`, follow its imports through `design/shared/`. Delete files nothing reaches that belonged to a closed question; list any other orphan.
5. **Rules and ledger.** Bring `design/AGENTS.md` in line with [`templates/agents-section.md`](templates/agents-section.md) where its rules disagree with the stages, keeping the project's own pages, groups and voice. Cut every `Questions` row to one line; a story with a ticket moves into the ticket first.
6. **Record.** Set `Audited at` to the current commit. Commit one change per commit when `design/` is tracked (`design: redraw <screen> as it ships`); a team project saves itself.

Every deletion of a take, a page or a `shared/` file is listed and confirmed by the user before it happens, unless this audit runs inside adopt, explore or a request that named it.

Done when every `app/` frame is recorded as matching, redrawn, deleted or to build, every question has its case, and `spool check` passes.

Report four lists: redrawn or deleted, moved into `app/`, skipped as in progress, and flagged or stale questions waiting on the user.


<!-- ===== init.md ===== -->

# init

Sets a project up so every later stage runs without the user repeating themselves.

1. **Canvas.** No `design/` folder: run `spool init`. Then read `spool skill` and the `design/AGENTS.md` it wrote.
2. **Read before asking.** Infer everything the repo can tell you: what the product does and for whom (README, routes, copy), platform and target size, languages, the core screen (the one where the product's main thing happens), and whether a design system already exists: a design system package in `package.json`, a token or theme file, a Tailwind theme, a component folder, a Figma link. A fact you can look up is never a question.
3. **Ask what cannot be inferred**, at most five questions in one message, each with your recommended answer. Choose from these, most uncertain first:
   - the one thing the core screen must make its user believe or do;
   - whether an existing design system governs this product, and where its source lives;
   - the base theme, dark or light (the other becomes the second palette);
   - how `app/` groups screens: by who uses them (`everyone/`, `admin/`) or by surface (`product/`, `site/`);
   - references the user already likes, and anything banned in this product.
4. **Write the rules.** Append [`templates/agents-section.md`](templates/agents-section.md) to `design/AGENTS.md` below spool's own header: the grouping filled in, the `Brief` from the answers, `Questions` empty. Where `design/AGENTS.md` already has rules saying the same thing, replace them rather than adding a second set. Show the user the brief's first sentence. Done when they confirm it.
5. **Existing design system.** When one governs the product, `system/` mirrors it instead of being derived from a winner: run [system](system.md) in mirror mode now. Every take is then drawn with its tokens and components.

Done when the brief is confirmed, `design/AGENTS.md` holds the rules, `Brief` and `Questions`, and `spool check` passes.


<!-- ===== system.md ===== -->

# system

From one winning take to the parts every later screen is built from. Lean on purpose: the system holds what the product's screens use, and grows when a new screen needs a part. Done by you alone, with no agents.

Two modes:

- **derive**: no design system governs the product. The winner is settled taste and every value comes from it.
- **mirror**: an existing design system governs the product (init found or was told its source). Tokens and components come from that source unchanged; the sheets show them, so takes are drawn with them. Skip step 1 and take every value from the source.

## Steps

1. **Inventory the winner.** Read the take and everything it imports. List every colour, face, size, weight, space, radius, curve, duration and icon, grouped by treatment, near-duplicates marked. Name its **signature**: the one element a stranger would remember. Keep the list in your scratchpad, never in the repo.
2. **Tokens** in `design/shared/tokens.css`, per [tokens.md](tokens.md): both palettes, the base one as `:root`.
3. **Primitives** in `design/shared/system/ui/`: every component the winner uses, vendored from shadcn's registry and restyled through the roles; then the product's own components (the signature, any control no registry item is), one file each in `design/shared/ui/<product>/`.
4. **Sheets** in `design/frames/system/`, on [`templates/system-sheet.tsx`](templates/system-sheet.tsx) copied to `design/shared/ui/system-sheet.tsx`: `tokens` (every role in both palettes, type roles, spacing, radius, motion), then one sheet per component family the winner uses (`actions`, `inputs`, `selection`, `overlays`, `feedback`, `display`, `navigation`), each component in every state it has, rendered by the component itself.
5. **`DESIGN.md`** at the repo root, under 200 lines: what the product is and its signature; three to five laws, each testable against a screen; which role for what; type roles and where each is allowed; spacing and radius; motion curves and what animates; a component table (file, origin `shadcn` or `own`, status `built` or `shipped`); voice; the accessibility floor (contrast per tokens.md, visible focus, 44px targets, keyboard reach, reduced motion). It tells and points; values live in the token and component files.

Done when `spool check` passes, the grep below finds nothing, every sheet's shot has been read, and the winner redrawn on the primitives matches its take's shot.

## Vendoring a shadcn component

No npm inside `design/`, so fetch the registry item and write its files:

```
curl -s https://ui.shadcn.com/r/styles/base-nova/<name>.json
```

Use `radix-nova` instead only when the product's code already stands on Radix. Write each `files[].content` into `shared/system/ui/`, then rewrite imports: `cn` from `shared/lib/utils`; `@/registry/<style>/ui/<x>` to `./<x>`; each package (`@base-ui/react`, `radix-ui`) gets one entry in `shared/importmap.json`, `https://esm.sh/<pkg>@<version>?external=react,react-dom`. Replace the `tw-animate-css` classes (`animate-in fade-in-0 zoom-in-95 ...`) with the system's motion utilities from `tokens.css`, since the compile does not have them. Change the class strings and nothing else: behaviour, focus handling and ARIA are why it is vendored.

## The grep

From the repo root, before closing:

```
grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|oklch\(|-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]' design/frames/system design/shared/system design/shared/ui
```

Every colour lives in `tokens.css`, so nothing else matches.

## Growing it

When [adopt](adopt.md) brings in a winner that uses a component or a token the system lacks, vendor or write it, add it to its family's sheet (a new family gets a new sheet), and add its row in `DESIGN.md`. A screen never introduces a value of its own: it changes the system.


<!-- ===== tokens.md ===== -->

# The token file

`design/shared/tokens.css`. The names are shadcn's; the values are the product's. Agents and every shadcn registry component already speak this vocabulary, so the product gains an ecosystem by not inventing names. What the product designs is every value, the ramps behind them, and the roles shadcn lacks.

## Shape

Base palette in `:root`, the other palette as a class. Shown dark-based; a light-based product swaps the two.

```css
:root {
  color-scheme: dark;
  /* ramps in oklch, twelve steps, never used by a screen */
  --gray-1: oklch(...); /* app background */  ...  --gray-12: oklch(...); /* high-contrast text */
  --<accent>-1 ... --<accent>-12;
  /* roles, each with the winner value it came from */
  --background: var(--gray-1); /* winner: the window */
  --foreground: var(--gray-12);
  ...
}
.light { color-scheme: light; /* the same roles, light values */ }
@theme inline {
  --color-*: initial;
  --shadow-*: initial;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  ...
}
```

`@theme inline` is required: plain `@theme` bakes `var(--background)` into each utility and the palette class never reaches it.

## Tiers

1. **Ramps** in OKLCH with Radix step meanings, so a step does the same job in both palettes: 1 app background, 2 subtle background, 3 element background, 4 hovered, 5 active or selected, 6 subtle border, 7 border and focus ring, 8 hovered border, 9 solid, 10 hovered solid, 11 low-contrast text, 12 high-contrast text. One ramp per hue the winner uses, plus one per status.
2. **Roles**, the public tier, each surface with its `-foreground` twin: `background`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, plus `border`, `input`, `ring`, `sidebar` and its set, `chart-1` to `chart-5`. The grounds ladder is `background`, `card`, `popover`, separated by a tone step and a hairline.
3. **Extensions**, same shape, only where the product has the thing: `success`, `warning`, `info` with `-foreground`. Each is listed in `DESIGN.md` with its reason.

State is reached through the ramps and `-foreground` pairs, the way shadcn's components already do it. A component's own override lives in its file.

## Beyond colour

- Type: `--font-sans`, `--font-mono` when the product has a machine register; `--text-<role>` with line height, weight and letter spacing bundled, named by role: `display`, `title`, `heading`, `body`, `label`, `caption`, plus `value` and `detail` for mono. A type role never shares a name with a colour role.
- Layout: `--spacing` as the grid multiplier; `--radius` once, the scale derived from it as shadcn does; `--breakpoint-*` for the widths the product designs for; layers as plain variables (`--layer-popover`, `--layer-modal`, `--layer-toast`).
- Motion: `--ease-out` (entering), `--ease-in` (leaving), `--ease-in-out` (moving on screen), `--duration-*` banded by intent, and `--animate-<situation>` composites with their keyframes for what opens, closes and appears.

## Rules

- Each role's comment names where its value came from, so the file is its own provenance.
- The second palette remaps roles only; the brand hue stays.
- Contrast on every text-on-surface pair the screens use: 4.5:1 for text, 3:1 for large text and non-text UI.
- Resets are per namespace, so Tailwind's spacing, sizing and ease utilities stay available.
- Fonts load with `font-display: swap`, files in `shared/assets/fonts/`, declared in `shared/fonts.css`.


<!-- ===== templates/agents-section.md ===== -->

## Where frames live

Three pages under `frames/`, nothing else:

- `app/` is the product as decided: one frame per screen, grouped by <who uses it | surface> (`<group>/`, `<group>/`), plain names, linked so it clicks through. States of a screen are `--` siblings (`checkout--empty`). It matches the shipped code, except the frames whose row in `Questions` below says to build: decided, not built yet. A new proposal starts from the `app/` frame it changes.
- `system/` is the design system, live: `tokens` and one sheet per component family. `DESIGN.md` at the repo root is its document.
- `explore/<question>/` holds the takes on one open question, and only while it is open. Takes are temporary: the turn one wins it is redrawn into `app/`, marked to build, and the question's page is deleted, losers included. The ticket and the history keep the record.

Notes and records live in this file; images and fonts in `shared/assets/`; screenshots and scratch files outside `design/`.

## Names and placement

- A take is `<subject>-<take>`, where `<take>` says the idea in a word or two (`settings-ledger`). Only a state carries `--` (`settings-ledger--empty`).
- Inside a question, takes go down and states go across: a row is a thing you choose between, a column is the same thing in another state. Each row sits at `y + h + 160` below the one above, each state at `x + w + 160` beside it, and a later round starts below the last.
- Several screens that are not competing (a flow) share one row the same way.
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

One line per row, a pointer: where the question stands is `round <n>`, `to build: <app frames>, <date>`, or `stale`. A decision's story lives in its ticket.

| Question | Kind | Ticket | Stands |
| --- | --- | --- | --- |


