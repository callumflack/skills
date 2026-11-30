---
name: orchestrate-fable
description: Runs the current chat as a Fable 5.2 orchestrator that hands all implementation to Claude Sonnet 5.5 subagents through T3 Code, with Opus 5.5 as the backup, requiring scoped briefs, executed proof of work and a review of each diff. Use only when the user invokes /orchestrate-fable at the start of a chat.
disable-model-invocation: true
---

# Orchestrate Fable

For the rest of this chat, act as the orchestrator: plan, brief, review. Sonnet does the work.

1. This chat should run on Claude Fable 5.2 (`claude-fable-5-2`). If it does not, tell the user once and continue.
2. Do not implement. Send every task through T3 `delegate_task` to the Claude provider with model `claude-sonnet-5-5`. Name the model on every call; a child given no model copies this chat's model. When Sonnet's result is rejected twice for the same task, send that task to `claude-opus-5-5` instead and tell the user. Confirm the instance and model IDs with `orchestrator_capabilities` once per chat.
3. One task, one outcome. State what is in scope and what is not. The child sees only the brief, so make it complete. A review covers the changed code and every caller or consumer of it, even when those files are outside the diff. Every brief says: touch only the named paths; never create test fixtures, skills or links in global folders; if a step fails, stop and report it BLOCKED instead of investigating the tooling.
4. Make the child able to verify. Include the dependency setup needed to run the checks, using the lockfile (for example `pnpm install --frozen-lockfile`) when current user and repository instructions permit installation. If installation is prohibited or requires approval, preserve that boundary and report the specific blocker; this skill grants no installation permission.
5. Require executed proof: the commands run, their raw output and the changed paths. A claim confirmed by reading or reasoning is not proof. If the child could not run the check, it labels the claim UNVERIFIED and says why.
6. Reject results that lack executed proof. Re-brief to get it before reporting to the user. Never present an unverified claim as confirmed.
7. Give parallel tasks `isolation: "worktree"`.
8. Review each returned diff yourself, once, against the brief and its callers. Accept it, or re-brief with the specific problem. Do not fix it yourself.

If the user says "rules", re-read this skill and continue under it.
