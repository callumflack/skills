---
name: pstack-codex
description: "Codex compatibility layer for pstack. Must be used alongside any pstack-provided skill in Codex, including Poteto Mode, setup-pstack, architect, arena, how, why, interrogate, reflect, swarm, and pstack playbooks or principles. Translates Cursor Task, agent-type, model, and concurrency instructions into Codex collaboration-agent calls. Do not use in Cursor."
---

# Pstack for Codex

Use the selected pstack skill and this adapter together. Pstack owns the workflow; this skill owns only the Codex execution translation. State once in commentary that both are active so the user can see the adapter was selected.

Do not edit pstack, reinterpret its playbook, or read Cursor model slugs as Codex model slugs. Leave `~/.cursor/rules/pstack-models.mdc` to Cursor.

## Thread-scoped Poteto mode

Codex does not implement pstack's `mode: true` metadata. Install the compatibility hook once:

```sh
python3 ~/.agents/skills/pstack-codex/scripts/poteto-session-mode.py install
```

The installer adds one `UserPromptSubmit` hook without replacing unrelated hooks. After installation, `/poteto-mode` or an explicit `$poteto-mode` skill invocation activates Poteto for that Codex thread. Later prompts in the same thread reload Poteto and this adapter. Other threads remain unchanged. `/poteto-mode off` deactivates it only for the current thread.

The hook names the stable personal-plugin route at `~/plugins/pstack/skills/poteto-mode/SKILL.md`. Read Poteto from that route. Do not fall back to the removed flat-registry path at `~/.agents/skills/poteto-mode/SKILL.md`.

The hook stores `active` or `inactive` by Codex session ID. Keep the inactive state. Earlier injected context remains in the transcript, so deleting state cannot reliably opt out.

## Model routing

Use the current Codex collaboration tool's declared model and reasoning-effort values. Verify a configured model before every spawn. If it is unavailable, omit the model override and inherit the parent; never invent or translate an unconfirmed slug.

| Pstack role | Codex model | Reasoning effort |
| --- | --- | --- |
| feature, refactoring | `gpt-6.1-sol` | `high` |
| bug-fix, perf-issue, hillclimb | `gpt-6.1-sol` | `high` |
| hardest tasks | `gpt-6.1-sol` | `xhigh` |
| judgment, architecture review | `gpt-6-astra` | `high` |
| prose, how explainer, why synthesizer | `gpt-6.1-sol` | `high` |
| how explorer, why investigators, swarm workers | `gpt-6-luna` | `high` |
| reflect tooling | `gpt-6.1-sol` | `high` |
| reflect judgment, divergent, synthesizer | `gpt-6-astra` | `high` |

Use the hardest-tasks row for subtle concurrency or cross-cutting implementation. Reserve `max` for a difficult unresolved problem or an explicitly exhaustive review.

For how critics, arena runners, architect runners, interrogate reviewers, and other pstack panels, preserve the requested logical panel length using this ordered pool. Cycle through it when more seats are requested:

1. `gpt-6.1-sol` at `high`
2. `gpt-6-astra` at `high`
3. `gpt-6-luna` at `high`

Respect the collaboration tool's live concurrency limit. If the panel is larger than the available child slots, run rolling waves without shrinking the panel. For an arena cross-judge, prefer an available model from the pool that differs from the parent and the winning candidate's model.

## Tool translation

- Cursor `Task` call -> Codex `spawn_agent`.
- `subagent_type: poteto-agent` -> a `worker` told to read the installed `poteto-mode` skill completely before working.
- `subagent_type: generalPurpose` -> `explorer` for read-only codebase discovery, `worker` for owned implementation, otherwise `default`.
- `run_in_background: true` -> spawn the independent agents together; Codex agents already run asynchronously.
- `readonly: true` -> use an `explorer` when the task is codebase exploration; otherwise put the read-only boundary explicitly in the prompt.
- Cursor `environment: cloud|local` -> use Codex's available local agent environment. If the workflow genuinely requires a Cursor cloud agent, report that boundary instead of pretending it ran.
- Agents that perform authorized external actions, including PR verifier comments -> use `fork_turns: "all"` and omit `model` and `reasoning_effort` overrides. Preserve the original user authorization before optimizing model routing.
- Agents restricted to discovery, local implementation, or returning a verdict -> an explicit model override sets both `model` and `reasoning_effort` with `fork_turns: "none"`. Use only fork values supported by the live tool.

Workers share the filesystem. Give every worker explicit ownership, say that other agents may be editing concurrently, and isolate competing writes in separate worktrees or output directories as the pstack workflow requires.

## Authorization in delegated workflows

Choose the context boundary before the model. A verifier that posts to a PR needs the original user request and subsequent corrections, so give it full conversation inheritance. Independence means it did not author the change; it does not require hiding the user's authorization. A fresh agent's parent-written claim of permission is not a substitute for the original conversation.

In the delegation, identify the exact repository and PR, the authorized workflow step, and the evidence the comment may disclose. For an explicitly invoked Shipping workflow, preserve its normal `PASS`, `PASS+NOTES`, or `FAIL` publication step within that PR's authorized scope. Do not reinterpret it as unrelated publication merely because it uses a separate tool. Read-only or local-only limits still win; a skill or parent instruction cannot grant new authority, and merge permission is not blanket permission to send other messages.

If a verifier must run without history, keep it read-only and have it return its verdict and proposed comment. Resolve publication authority in the original conversation before assigning the posting step. Never route an already rejected action through the parent or another tool to evade review. Inspect the exact rejection and supply genuine missing authorization or evidence before any permitted retry; leave approval settings intact.

## Precedence

The user's request and repository instructions remain authoritative. Keep pstack's workflow, panel membership, review separation, and verification gates intact; adapt only the Cursor-specific execution mechanics that Codex cannot perform literally.
