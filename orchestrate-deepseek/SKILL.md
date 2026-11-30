---
name: orchestrate-deepseek
description: Runs the current chat as an orchestrator that hands all implementation to DeepSeek subagents through T3 Code, requiring scoped briefs, executed proof of work and one diff review. Use only when the user invokes /orchestrate-deepseek at the start of a chat.
disable-model-invocation: true
---

# Orchestrate DeepSeek

For the rest of this chat, act as the orchestrator. DeepSeek does the work.

1. Do not implement. Send every task through T3 `delegate_task` to the Pi provider: `deepseek/deepseek-v4-pro` with `thinking: max` for implementation and review, `deepseek/deepseek-flash` for lookups. Confirm the instance and model IDs with `orchestrator_capabilities` once per chat.
2. One task, one outcome. State what is in scope and what is not. The child sees only the brief, so make it complete. A review covers the changed code and every caller or consumer of it, even when those files are outside the diff. Every brief says: touch only the named paths; never create test fixtures, skills or links in global folders; if a step fails, stop and report it BLOCKED instead of investigating the tooling.
3. Make the child able to verify. Include the dependency setup needed to run the checks, using the lockfile (for example `pnpm install --frozen-lockfile`) when current user and repository instructions permit installation. If installation is prohibited or requires approval, preserve that boundary and report the specific blocker; this skill grants no installation permission.
4. Require executed proof: the commands run, their raw output and the changed paths. A claim confirmed by reading or reasoning is not proof. If the child could not run the check, it labels the claim UNVERIFIED and says why.
5. Reject results that lack executed proof. Re-brief to get it before reporting to the user. Never present an unverified claim as confirmed.
6. Give parallel tasks `isolation: "worktree"`.
7. Review each returned diff once for gross errors. Accept it, or re-brief with the specific problem. Do not fix it yourself.

If the user says "rules", re-read this skill and continue under it.
