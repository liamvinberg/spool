# adopt

The user names a winning take. It becomes part of the product as decided, and the question is closed.

1. **Delete the losers** the same turn: every other take on the question's page, their states, and their code. Ask nothing about them.
2. **System.** When `design/frames/system/` is empty, run [system](system.md) on the winner first. Otherwise grow the system with whatever the winner needs that it lacks (system.md, "Growing it").
3. **Into `app/`.** Redraw the winner on the shared tokens and primitives as the `app/` screen it decides: replacing the frame it changes, or as a new frame in its group. Parts that more than one screen reaches move to `shared/ui/<product>/`. Fix the links so it clicks through with its neighbours.
4. **Close the question.** Delete `design/frames/explore/<question>/` and its `shared/ui/explore/<question>/`. In `Questions` in `design/AGENTS.md`, move its row to **To build**: the `app/` frames it changed, the ticket, today's date.
5. **Hand off.** Write the note an implementing session needs, in your reply: which `app/` frames changed, which shared files and tokens to port and where they map in the product's code, and the `DESIGN.md` sections that apply. When a ticket is linked, offer to post the note there.

Done when `spool check` passes, `spool flows` reports no missing targets, the explore page is gone, and the row is under To build.

A frame under To build is ahead of the code on purpose. [audit](audit.md) leaves it alone until the code matches, then removes its row.
