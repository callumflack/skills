---
name: choose-oracle
description: Choose the cheapest falsifiable verification oracle before writing tests, harnesses, or formal models. Use before verifying a bug, async flow, browser behaviour, or production drop, or when deciding between real-code walks, browser checks, live readback, and TLA+.
created: 2026-12-04
---

# Choose Oracle

Pick the proof layer by the failure sphere before building tests, harnesses, or models. A thorough check in the wrong sphere produces false confidence.

| Failure sphere | What models and unit mocks miss | Cheapest falsifiable oracle |
| --- | --- | --- |
| Async interleavings | Model-to-code drift and omitted fault steps | Single owner by design, or seeded real-code walk on controllable ports (`event-order-walk`) |
| Browser, network and platform physics | Preflight aborts, iframe teardown, CSP framing, storage partitioning, keyboard or viewport resize | Real browser over real origins with injected delay and a negative control |
| Wire contracts and live config | Deployed endpoints diverging from docs; silent `204` drops from missing secrets | Live readback against the deployed boundary at the destination |
| Production frequency and human behaviour | Whether real users actually hit the window | Production funnel counts and logs before fixing |
| Structural complexity | Tangled ownership across retries, polling, and teardown | Simplify module ownership first so code becomes directly drivable |

## Gate Before Building

1. **Name the promise and failure sphere.** State the user promise that can break and which row of the table owns that failure.
2. **Size against live data when available.** Check production telemetry or logs before proving or hardening a narrow race. When live frequency is unknown or an active experiment is affected, capture the minimal failing replay and stop until production data sizes it.
3. **Check the code seam.** If a 100-line test cannot instantiate and drive the real logic through injected ports, simplify ownership first rather than verifying around a monolith.
4. **Pick the cheapest oracle that can go red on the real bug.** Route single-module port-drivable ordering or retry bugs to `event-order-walk`. Route browser/transport physics to a real-browser check with an injected network or preflight delay and an observed pre-fix failure. Route wire/config assumptions to destination readback. Reach for TLA+ only when a claim crosses multiple independent actors one test cannot hold, depends on conditional liveness, or requires checking every ordering within bounds — and keep any source-sync hashes scoped to narrow decision files and specs, never test files.
5. **Keep only tests that earn their keep.** Retain seeded real-code walks, pure high-stakes input-to-output boundary logic (escaping, crypto, protocol decoders, SQL sanitization), and pre-fix red bug regressions (`bug-repro-test-first`); skip implementation-mirroring unit mocks.

## Done

State a four-line oracle decision before writing verification code:

- **Failure sphere:** named row from the table above.
- **Live signal:** observed production count/frequency, or explicit `unknown (stop gate active)` / `no telemetry surface`.
- **Seam & chosen oracle:** real entry point/ports and the single cheapest check that can fail on the bug.
- **Outside the proof:** what remains simulated, unverified, or left to another sphere.
