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
