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
4. **Write the rules.** Append [`templates/agents-section.md`](templates/agents-section.md) to `design/AGENTS.md` below spool's own header: the grouping filled in, the `Brief` from the answers, `Questions` empty. Where `design/AGENTS.md` already has rules saying the same thing, replace them rather than adding a second set. Show the user the brief's first sentence. Done when they confirm it. Make sure the repo's root `AGENTS.md` (or `CLAUDE.md`) has the line: "Design lives in `design/` (spool). Read `design/AGENTS.md` before shaping UI; when `DESIGN.md` exists, read it first."
5. **Existing design system.** When one governs the product, `system/` mirrors it instead of being derived from a winner: run [system](system.md) in mirror mode now. Every take is then drawn with its tokens and components.

Done when the brief is confirmed, `design/AGENTS.md` holds the rules, `Brief` and `Questions`, and `spool check` passes.
