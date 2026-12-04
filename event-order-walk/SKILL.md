---
name: event-order-walk
description: Drive real stateful async code against held-promise ports with a seeded event-order walk, faults on every request kind, and a quiet-period end-state check. Use when finding or guarding ordering, race, retry, stale-reply, or stranded-state bugs in a module with controllable ports.
created: 2026-12-04
---

# Event Order Walk

Drive the real production logic against scripted held-promise ports instead of translating state machines into a separate specification. Use this for single-module or component async flows with injectable dependencies; escalate to a formal model only when a rule crosses multiple independent actors one runner cannot hold, requires conditional external liveness, or demands exhaustive order checking within bounds.

## Steps

1. **Wire the real logic to held-promise ports.** Render the real component flow (under React `StrictMode` for React UIs) or instantiate the real stateful controller with scripted dependency ports where every async call stays pending until the test explicitly settles it in any order.
2. **Enumerate enabled events and run a seeded walk.** At each step, list all enabled user actions, timer advances, background beats, and pending promise settlements. Pick the next step with a deterministic seeded PRNG (typically 200–250 seeds of 10–15 steps) and record the full event log so any failure prints its seed and exact sequence.
3. **Fault every request kind, including reads.** Give every pending request kind failure outcomes (network error, timeout, HTTP error, or stale version) alongside success replies. Allowing reads, refreshes, or status polls to always succeed masks stranded-state bugs where a failed read is never retried.
4. **Assert invariants after every step and run a no-fault control.** Check user-visible safety rules on every transition (for example, controls lock while saving, at most one active submission, and sent payloads match visible state). Compare against a paired no-fault run to separate ordering races from fault-recovery bugs.
5. **Advance through a quiet settling window and check end-state liveness.** Once random steps finish, advance simulated time across a quiet period with expected background updates continuing and no new faults, then assert terminal end-state agreement (for example, a finished job saved its result instead of staying stranded on progress). Without both faults on reads and a quiet-period end check, stranded screens pass every per-step rule.
6. **Prove the walk fails on the bug.** Run the walk against the pre-fix revision or a deliberately broken control so you observe a red failure before accepting it as a regression guard.

## Done

- Failure output prints the exact reproducing seed and event sequence.
- Fault outcomes cover both writes and reads/refreshes, paired with a no-fault control run.
- Quiet-period end-state liveness is asserted after the random walk completes.
- Pre-fix failure and post-fix pass are observed directly (exact counts recorded).
- Real vs. simulated dependency boundaries are listed explicitly.
