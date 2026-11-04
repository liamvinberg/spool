# audit

Keeps `design/` honest: `app/` matches the product, `system/` matches the code's system, and nothing temporary has settled into sediment. Shipped code wins, except over a frame listed under To build.

## Quick check

The first step of every explore, and enough on its own most days.

1. When the product has a `design:sync` script, run it with `--check`.
2. Compare the product's UI code against the commit recorded as `Audited at` in `Questions` in `design/AGENTS.md`: `git diff --stat <sha> HEAD -- <the product's UI folders>`.

Clean sync and no UI change: say so in one line and stop. Anything else: run the full audit.

## Full audit

Before touching anything, run `git status --short design/` when `design/` is tracked. A path with uncommitted changes belongs to a session still drawing: leave its question or frame alone and list it as skipped.

1. **Scripts.** When the product has UI code but no `design:sync`, fit [`templates/design-sync.ts`](templates/design-sync.ts) and [`templates/design-lint.ts`](templates/design-lint.ts) to it (the config block at the top of each), add `design:sync` and `design:lint` to its `package.json`, and add `design:lint` to its check script. Then run `design:sync`, so tokens and primitives come from the code and never by hand.
2. **App parity.** For every frame under `design/frames/app/`, find the code that draws the same surface and read it: structure, copy, sizes, tokens, motion. Drift is any difference a person would see. Redraw drifted frames from the code, in the shared file when one exists, so every take that reaches it inherits the fix. Delete a frame whose surface no longer ships. For a frame under To build: when the code now matches it, remove its row; otherwise leave it.
3. **Questions.** For every page under `design/frames/explore/`, read its row and ticket, and `git log -3 --date=short -- <folder>`. Act on the first case that fits:
   - **open and moving** (ticket in progress, or changed in the last two weeks): leave it;
   - **built on drifted ground** (an `app/` screen it starts from was redrawn in step 2): leave it and flag it;
   - **open and stale**: keep it and list it with a one-line summary for the user to argue further or retire.
4. **Orphans.** From every remaining `frame.tsx`, follow its imports through `design/shared/`. Delete files nothing reaches that belonged to a closed question; list any other orphan.
5. **Record.** Set `Audited at` in `Questions` in `design/AGENTS.md` to the current commit. Commit one change per commit when `design/` is tracked (`design: redraw <screen> as it ships`); a spool team project saves itself.

Done when every `app/` frame is recorded as matching, redrawn, deleted or to build, every question has its case, and `spool check` passes.

Report three lists: redrawn or deleted, skipped as in progress, and flagged or stale questions waiting on the user.
