---
name: audible-attention
description: Delivers checked macOS speech when the user requests audible attention during AFK work and a decision, approval or manual action is needed.
---

# Audible attention

When the user has requested audible attention, speak one short request before posting the written question. Say what is needed and where to answer. Keep sensitive values out of speech and exact approval scope in the written question. Routine progress stays quiet; continue independent authorized work while waiting.

## macOS

Resolve `scripts/speak.py` relative to this skill's installed directory. For the canonical local registry:

```sh
python3 ~/.agents/skills/audible-attention/scripts/speak.py "I need your decision. Please answer the question in this chat."
```

The helper uses macOS `say`, `afinfo` and `afplay`: synthesize into a private temporary directory, require nonzero audio bytes and positive duration, play the clip, then clean up. It changes no audio settings and installs nothing.

A sandboxed `say` can exit successfully with zero audio. If macOS speech services are unavailable inside the sandbox, run the whole helper through the executor's approved outside-sandbox path. Respect any denial. On other systems, use an available approved speech capability or report audio unavailable.

Require completed playback before reporting that the request was spoken. If synthesis, inspection or playback fails, report the audio failure with the written question. Completed playback does not prove the person heard it. Wait for their actual answer; speech and silence grant no action permission.
