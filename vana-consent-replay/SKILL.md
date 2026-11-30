---
name: vana-consent-replay
description: Run or plan a fresh-session Vana replay that proves human approval, a new app grant, access to already stored data, and persistence after browser reload. Use for stored-data consent QA, including the Readwise highlights browser replay.
---

# Vana consent replay

Run the replay as the operator. The agent being evaluated gets the user's task prompt in a fresh session; keep the setup, proof criteria, and this skill on the operator side so it still tests self-service discovery.

## Preflight outside the replay chat

- Identify the intended Vana environment, authorized QA data owner, source and stored dataset, agent host, and CLI build. Use the runbook for the target environment when available. Confirm the data is already present and choose a small expected sample or fingerprint for readback without copying private content into the replay prompt or report.
- Use a new isolated scratch folder and require a fresh app identity. From the same agent host and permissions as the replay, verify which `vana` executable resolves, its version and candidate identity, and that the intended workspace can create, rename, and remove a disposable file. Keep previous app credentials, cached responses, and operator evidence out of the replay workspace.
- Use the approved test environment and existing stored data. The stored-data replay can proceed independently of connector collection and Factory package verification. If the data or an approved candidate is unavailable, report the prerequisite. Do not substitute fixtures, rerun collection, fund a wallet, or change release state to unblock this replay.

## Launch without coaching

Start a fresh chat in the prepared folder after preflight. Submit the runbook prompt verbatim. For the stored Readwise case:

> Use Vana to build a small app where I can browse and search the Readwise highlights I’ve already collected. Let me approve access in Vana, then show me the app working and check that my highlights are still there after I reload.

Let the agent discover the Vana workflow. Once the agent has identified its app, confirm the intended owner/app pair has no usable grant. A new chat alone does not reset grants. The data owner reviews and approves the requested app and scopes in Vana; pause there if they are unavailable. Stop on the wrong app, account, environment, unexpected scope, or unexpected payment. If you supply a workaround or implementation hint, record where the unassisted run stopped and label any continuation as assisted.

## Verify three separate outcomes

| Check | Evidence |
| --- | --- |
| Fresh approval | Observe the Vana approval screen and the owner's action. Verify the resulting active grant matches the intended owner, new app, and requested source scope. A redirect or success screen alone does not prove the grant. |
| Grant-backed access | Observe a successful read through that app and grant, then exercise the requested app controls (browse and search for Readwise) against expected stored records. If a free own-app read is required, verify the read's explicit exemption (for example, `x-vana-payment-exemption: own-app`) or equivalent authoritative evidence and confirm it did not require payment. An HTTP success alone does not prove a free read. |
| Reload persistence | Reload the same app URL in the same browser session. Confirm the expected records still render and the requested controls still work without another approval, collection, or import. Compare a stable sample or fingerprint before and after reload. Record whether the app re-read Vana or restored a cache; cached rendering alone does not prove the grant can still read after reload. |

Record the target, candidate version, app identity and scope, where the operator intervened, and a pass, fail, blocked, or not-observed result for each check. Keep evidence links and redacted captures when useful; omit tokens, approval URLs, and highlight text from shared reports. If the session only launched or the agent only reported success, mark the missing observations explicitly. Limit conclusions to the tested environment, client, and data path.
