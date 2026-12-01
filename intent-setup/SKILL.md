---
name: intent-setup
description: Look up preferred models for the six standalone Intent specialist skills (`intent-lead`, `intent-dev-bro`, `intent-diagram-maker`, `intent-ui-designer`, `intent-state-machine-auditor`, `intent-security-review`). Use when asked what model to use for an Intent skill, `/intent-setup`, or checking preferred vs original Sutter Hill models before choosing a chat model.
---

# Intent model lookup

The six `intent-*` specialist skills strip upstream `model` and `codingAgent` fields on import so they always run directly on whatever model is selected in the current chat—with no per-harness rule files (`intent-models.md` / `.mdc`) or subagent wrappers. Use this table to check the preferred model for a specialist, or edit this file to change your personal defaults.

## Preferred models

| Skill | Role | Preferred model | Sutter Hill original (stripped on import) |
| --- | --- | --- | --- |
| `intent-lead` | Spec and subagent coordinator | Current chat model | None |
| `intent-dev-bro` | Scoped implementation and flow verification | Claude Sonnet (`high`) | Empty (harness default) |
| `intent-diagram-maker` | Intent Diagram Maker | Claude Opus (`high`) | `opus5.5` |
| `intent-ui-designer` | Ask LukeW (interface design) | GPT-6 Astra (`high`) | `gpt6-astra` |
| `intent-state-machine-auditor` | Lifecycle and state-machine audit | Claude Opus (`high`) | None |
| `intent-security-review` | Vulnerability Scanner | Claude Opus (`high`) | `opus4.7` |

## Usage

1. When asked which model to use for a specific `intent-*` skill, give its **Preferred model** (and mention Sutter Hill's original only if helpful) so the user can pick it in the chat's model selector before invoking `/<skill>`.
2. When `/intent-setup` is invoked generally, display the table above.
3. In T3 Code, if the user explicitly asks to switch the current thread to a specialist's preferred model, check exact provider and model IDs with `orchestrator_capabilities` and call `t3_thread_configure` (`modelSelection`) so their next message runs on that model; otherwise leave model selection to the user.
4. Never write per-harness rule files (`~/.claude/rules/intent-models.md`, `~/.cursor/rules/intent-models.mdc`), edit `AGENTS.md` / `CLAUDE.md`, or add `model` / `codingAgent` fields back into `intent-*/SKILL.md`.
