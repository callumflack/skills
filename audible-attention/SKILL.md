---
name: audible-attention
description: Delivers verified spoken requests for human attention during AFK work. Use when the user asks for audible questions or is away from the keyboard and a decision, approval or manual action is needed.
---

# Audible attention

Speak the short request before posting its written question. Keep doing independent authorized work while the reply is pending.

Use this when the person has asked for audible attention during AFK work. Routine progress remains quiet. Audio does not grant permission, replace a written approval request, or make silence an answer.

## Ask audibly

1. Resolve everything available without the person. Name the specific decision or manual action still needed and its consequence. Reuse an existing pending question rather than asking it again.
2. Prepare one short spoken request: what is needed, why, and where to answer. Keep exact approval scope in the written question. Never speak passwords, tokens, codes, private source content or other sensitive values; use a generic description and point to the chat.
3. Use an available speech tool with a meaningful delivery result. On macOS, use the bundled helper below. Run it through the executor's normal outside-sandbox path when macOS speech services are unavailable inside the sandbox. Respect approval review; do not bypass a denial.
4. Confirm the helper reports completed playback, then post the written question through the chat's normal input or approval mechanism. If audio fails, report that failure explicitly; do not claim the request was spoken or silently wait as though the person heard it.
5. Continue independent work. Keep the unresolved question and its owner at the existing task owner. Resume the dependent action only when the actual answer or required manual action is observed. Do not repeatedly interrupt, infer consent from elapsed time, or ask again for an action already authorized.

## macOS invocation

Resolve the helper relative to this skill. With the canonical local registry:

```sh
python3 ~/.agents/skills/audible-attention/scripts/speak.py "Callum, I need approval for the test transaction. Please answer the exact question in this chat. I am continuing the other setup."
```

Input is one concise, non-sensitive attention message. The helper uses the installed macOS `say`, `afinfo` and `afplay` commands. It writes speech into a private temporary directory, requires nonzero audio bytes and positive duration, plays the verified clip, and removes it afterward. It changes no voice, volume, output device or system preference and installs nothing.

Run the whole helper outside the sandbox when needed, not just playback. A sandboxed `say` can exit successfully while producing an AIFF header with zero audio. Missing commands, empty audio, synthesis failure and playback failure must remain failures. On another operating system, use its approved speech capability with equivalent proof or report audio unavailable; this helper does not supply a fallback.

## Proof and authority

The helper reports synthesis metadata and completed playback. That does not prove the person heard it; only their acknowledgement establishes receipt. Keep these stages distinct.

The observed macOS repair produced zero audio inside the sandbox despite exit status zero. The same native commands outside it produced a nonempty 5.53-second clip, completed playback, and received a human confirmation of hearing. This supports the command path, not automatic success in every audio environment or improved future AFK outcomes.

This skill adds no credential, publication, deployment, transaction or messaging authority. Existing task permissions, exact-action approvals and manual-login boundaries still apply.
