# explore

Rounds of takes on one question, until one clicks for the user. They steer by deleting: whatever is still on the question's page when they say "more" is a **keeper**.

## Before the first round

1. Run [audit](audit.md)'s quick check, so takes start from the product as it is.
2. Name the **question** in kebab case (`settings`, `inbox-triage`): a page at `design/frames/explore/<question>/`. One question per page. Add its row to `Questions` in `design/AGENTS.md` with the ticket when there is one.
3. Fix the **unit**: one working screen, by default the brief's core screen in the target size. A landing hero is the unit only when the product is a site. A take is that screen, playable: real copy, real interactions, motion on every state change, the states a person reaches by using it.

## A round

1. **Slots.** Each designer agent gets a **lens** and draws two takes.
   - Round one: 10 agents, each with a different lens from [starts.md](starts.md) that fits the product.
   - Later rounds, from the keepers: one agent per keeper (up to three) pushing it further, one agent mixing two keepers when there are at least two, and one wildcard agent on a lens not used yet. When everything was deleted, run round one again on lenses not used yet.
   - A number from the user (`explore 12`) sets the takes in the round; agents are half of it, rounded up.
2. **Spawn.** All agents in one message, on the strongest model the harness has, at high effort. Each prompt is [designer.md](designer.md) with its slot filled. Write only the slot; the brief, taste and system are files the designer reads.
3. **Judge** when every agent has reported. For every take: `spool check`, `spool shot`, read the shot. Send back a take that fails to boot, breaks a taste rule, carries placeholder copy, or repeats another take's idea, with the reason in one line.
4. **Lay out** per `design/AGENTS.md`: one column per round, left to right, takes stacked down the column. Write `x` and `y` into each `frame.json`.
5. **Hand over**: the takes in one line each (name and its bet), the one or two you would open first and why in a line, then: "delete what doesn't work and say more, or name a winner." Update the question's round in `Questions` in `design/AGENTS.md`.

Done when every take of the round boots, passes the judge, sits in its column, and is in the hand-over.

The rounds end when the user names a winner: run [adopt](adopt.md). A question tied to a ticket may stay open for weeks; it stays until it is decided or the user retires it.
