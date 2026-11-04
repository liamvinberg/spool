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
