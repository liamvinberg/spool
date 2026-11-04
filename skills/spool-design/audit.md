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
