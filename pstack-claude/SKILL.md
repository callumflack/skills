---
name: pstack-claude
description: Claude Code compatibility layer for pstack. Sets the model for each pstack role in Claude Code and T3 Code, and applies pstack's own Claude Code guide for tool names. Use whenever a pstack skill or Poteto mode runs in Claude Code.
---

# Pstack for Claude

Use the selected pstack skill and this adapter together. Pstack owns the workflow; this skill owns only how it runs in Claude Code. State once that both are active.

## Tool names

Read pstack's own guide once per session and follow it for tools and subagent fields: `docs/harness/claude-code.md` in the pstack plugin folder (the folder above the running pstack skill's `skills/` directory). Its Models section does not apply; use the table below.

## Models

This table is the only place pstack's models are set for Claude. It overrides pstack's skill defaults, the guide's Models section and any `~/.claude/rules/pstack-models.md`. To change a model, edit this table.

Seats:

- **Opus**: Claude `Agent` with `model: "opus"`, `effort: "high"`.
- **Sonnet**: Claude `Agent` with `model: "sonnet"`, `effort: "high"`.
- **Sol**: in T3 Code, `delegate_task` to the Codex provider, model `gpt-6.1-sol`, `reasoningEffort: medium`. Outside T3, use Sonnet and say so.
- **Parent**: omit `model`; the role runs on the chat's own model.

| Pstack role                              | Seat                      |
| ---------------------------------------- | ------------------------- |
| feature, refactoring                     | Sonnet                    |
| bug-fix                                  | Opus                      |
| perf-issue                               | Opus                      |
| hillclimb                                | Opus                      |
| judgment and prose                       | Opus                      |
| hardest tasks                            | Opus                      |
| how explorer                             | Sonnet                    |
| how explainer                            | Opus                      |
| why investigators                        | Sonnet                    |
| why synthesizer                          | Opus                      |
| reflect tooling                          | Sol                       |
| reflect judgment, divergent, synthesizer | Opus                      |
| swarm workers                            | Sonnet                    |
| arena runners                            | Opus, Sol, Sonnet, Parent |
| architect runners                        | Opus, Sol, Sonnet, Parent |
| interrogate reviewers                    | Opus, Sol, Sonnet, Parent |
| arena cross-judge pool                   | Opus, Sol, Sonnet         |

A panel runs one subagent per listed seat. The arena cross-judge takes the first seat from a model family other than the parent's and the winning candidate's. In T3 Code, call `orchestrator_capabilities` once per chat and confirm the Sol model before using it. If a seat is unavailable, use Sonnet and say so. Never invent a model ID.

A Sol seat runs outside Claude, so it cannot use `pstack:poteto-agent`. Tell it to read Poteto mode's `SKILL.md` in full before working, and give the absolute path: the `poteto-mode` skill's base directory plus `/SKILL.md`.

## Verification

A fresh worktree has no dependencies. Every subagent that touches code installs them first with the lockfile, for example `pnpm install --frozen-lockfile`. The user authorizes this install. Proof means executed evidence: the commands run, their raw output and the changed paths. A claim confirmed by reading or reasoning is UNVERIFIED. Keep every pstack verification gate.

## Precedence

The user's request and repository instructions remain authoritative, except that the user's dependency-install authorization above overrides any instruction to report missing binaries instead of installing. Keep pstack's workflow, panel membership, review separation and verification gates intact; adapt only how they run in Claude Code.
