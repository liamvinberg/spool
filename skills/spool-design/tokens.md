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
