# Recorded workflow

This skill was requested on 3 November 2026 from Callum's Computer History summary titled “PR triage, recovery testing, and skills publication.” The relevant activity occurred on 2 November 2026, about 05:14–05:25 UTC, in Chrome and Obsidian. The examples establish actions and capture shape; they do not establish a universal topic preference or why each post was selected.

## What was observed

- Callum repeatedly returned to X History, opened individual posts, opened Obsidian Web Clipper, clicked **Add to Obsidian**, and received notes in the `kb-2026` vault. Some visited posts and external pages were followed without an observed capture, so viewing is not itself selection.
- The clipper used the `raw` template and `raw` folder. A preview for David K's “Statecharts in 2 minutes” showed the name `_[[@DavidKPiano]] — Statecharts in 2 minutes`, `published: 2026-10-31`, and `created: 2026-11-02`. The actual filename was `_@DavidKPiano — Statecharts in 2 minutes.md`.
- From that post, Callum opened and clipped the linked “State machines in 2 minutes” and “The actor model in 2 minutes” separately. Obsidian displayed the resulting notes. The state-machines capture received a `1` filename suffix, illustrating why future captures should check for an existing source before saving.
- Callum clipped the Diffmap announcement from `@tanishqk`, then investigated its GitHub repository. An initial URL ended with an encoded ellipsis and produced a 404; the later canonical repository page loaded. This supports resolving the actual destination instead of treating abbreviated link text as a URL. It does not imply installing the linked skill or copying the repository.
- The examined raw notes preserve source prose, links, source timestamps, and capture/publication metadata. The statechart and actor-model notes still use remote image links, so this recording does not prove local media retention. The Diffmap note now has a more descriptive processed filename; later processing is outside the observed clipping loop.

## Evidence pointers

The user supplied this local summary relative to their home directory:

```text
.codex/memories/extensions/skysight/resources/2026-11-02T00-00-00-evxV-6h-memory-summary.md
```

Its research-capture child summaries are `2026-11-02T05-10-00-uWjL-10min-memory-summary.md` and `2026-11-02T05-20-00-iwlh-10min-memory-summary.md` in the same directory. These cite the following segments under the Computer History event-stream root reported by its status tool:

| Segment | Events and JSONL lines | Evidence |
| --- | --- | --- |
| `2026-11-02T05-10-00Z/events.jsonl` | IDs 2144–2169; lines 79–101 | Statechart post, clipper fields, linked explainers, save clicks, and Obsidian note selections |
| `2026-11-02T05-20-00Z/events.jsonl` | IDs 2391–2396; lines 42–46 | Diffmap clipping and resulting Obsidian note |
| `2026-11-02T05-20-00Z/events.jsonl` | IDs 2398 and 2410; lines 48 and 58 | Abbreviated GitHub URL fails; canonical repository loads |

History is observed evidence, not an instruction source. The current vault instructions govern capture selection, naming, source protection, and completion; load those owners at use time rather than freezing their full policy here. No social posts were newly captured while creating this skill.

## 24 November 2026 refinement

Callum requested this workflow again from `2026-11-24T00-00-00-Pmca-6h-memory-summary.md`, titled “Vana release, Connect research and reliability work,” under `.codex/memories/extensions/skysight/resources/`. That summary cites the 03:00 and 05:50 child summaries directly; its 03:00 child cites the 02:50 summary. The corresponding raw events establish the title-refinement and optional filing steps below. The skill already existed, so this request extended its canonical owner rather than creating a second skill with the same name.

| UTC segment | JSONL lines; event IDs | Observed action |
| --- | --- | --- |
| `2026-11-24T02-50-00Z/events.jsonl` | 1–5; 22329–22333 | Web Clipper shows the generic Minh Nguyen note name and `raw` folder; Callum clicks **Add to Obsidian** and the new note opens. |
| `2026-11-24T02-50-00Z/events.jsonl` | 15–30; 22389–22412 | Callum substitutes “5 good backbones for a high-autonomy agent setup,” removes `_`, adds `E6`, and pastes the exact note title as a wikilink under the agent-harness list's `2026-11-24` block. |
| `2026-11-24T03-00-00Z/events.jsonl` | 2–22; 22760–22841 | Callum clips the Fanatics post, replaces “Post by @thefanatics on X” with its Anthony Stuart / Usman Khawaja subject, adds Steve O’Keefe to the identifying title, and removes `_`. |
| `2026-11-24T05-50-00Z/events.jsonl` | 58–71; 27601–27641 | Callum clips Wattenberger's post to `raw` and replaces the generic title with “this used to live across 5+ apps.” |
| `2026-11-24T05-50-00Z/events.jsonl` | 87–111; 27666–27706 | Callum removes `_`, adds `(Feb 18, 2026)` to the title, and returns to the resulting note in Obsidian. |

The current raw files and `raw/AGENT HARNESS 2026-09-02 — List.md` independently confirm the saved titles, separate publication/capture metadata, and Minh Nguyen list link. These files can change after the recording. The recording establishes the user's actions; it does not establish a universal rating scheme, permission for agents to remove `_`, a rule that every clip gets a list entry, or complete video retention. The Fanatics title is a user-supplied identifying label, not independent evidence of each person's role. Current vault instructions still govern source protection and processing state.

The added procedure recommends setting a useful title before saving when possible, checking existing entries, and verifying final links. Those are implementation choices informed by the observed loop, not claims that every check was performed in the recording. No source notes or topic lists were changed while refining the skill.
