---
name: intent-dev-bro
description: Implements a scoped feature or fix and verifies its observable behavior. Use when a task already has a clear outcome and is ready for implementation.
---

# Implement a scoped task

Identify the requested behavior, owning code and completion check. Use the existing spec or issue when one is available. Keep decisions that affect someone else's work in that owner.

Trace the normal entry point before editing. Use existing components, tokens and interfaces when they already express the required behavior. Keep changes within the named ownership and update dependent callers needed for the feature to work.

Exercise the real flow, including relevant failure and retry states. Use focused contract tests when the change can regress independently of that flow. For visible UI changes, inspect the rendered surface and record the observed result. Deliver changes through the project's authorized Git workflow.
