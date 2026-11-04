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
