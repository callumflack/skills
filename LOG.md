# Worklog

## 2026-12-02 — Retire shelf skill

- **Scope:** Moved `shelf/` to `archive/shelf/` and removed `shelf` from `README.md`, `skills.sh.json`, `package.json`, and all runtime symlinks (reclaiming ~213 chars of Claude Auto headroom; `41` authored skills, `105` registry skills).

## 2026-12-02 — Rename skill-shelf to shelf and fix search and mount

- **Scope:** Rename `skill-shelf` to `shelf` (`shelf/SKILL.md`, `README.md`, `skills.sh.json`, `package.json`, `scripts/link-skills.sh`), teach bare `/shelf` to immediately list packs and repo mount status instead of returning nothing, fix `shelf.mjs search` so exact pack queries (e.g. `cloudflare`) and `--all` return every match without silent 20-item truncation (capping broad queries at 25 with a remaining count), and fix `mount`/`unmount`/`status` to target both `<repo>/.agents/skills/` and `<repo>/.claude/skills/` so mounted skills appear in Claude Code as well as Antigravity/Codex/Cursor.

## 2026-12-01 — Add skill-shelf and mark slash-only authored skills

- **Scope:** Add `skill-shelf` (`SKILL.md`, `scripts/shelf.mjs`, `scripts/shelf.test.mjs`, README, `skills.sh.json`, `package.json`) to search `~/.agents/shelf/` on demand and mount packs per repo; add `disable-model-invocation: true` plus Codex `agents/openai.yaml` (`policy.allow_implicit_invocation: false`) to 15 slash-only authored skills (and `openai.yaml` policy to `orchestrate-deepseek` and `orchestrate-fable`); tighten `intent-setup` description.
- **Verified locally:** `npm run verify` (formatting, `42` active skills catalogue, 6 verbatim Intent checks, 4 Intent tests, 7 link-checker tests, 2 `skill-shelf` tests), `scripts/check-links.sh` (`42 authored; 99 registry skills` across all 5 runtimes), live `shelf.mjs` search/list checks, and paragraph checks pass.

## 2026-12-01 — Rename setup-intent to intent-setup and simplify to model lookup

- **Scope:** Rename `setup-intent` to `intent-setup` (`<namespace>-setup` convention), remove `~/.claude/rules/intent-models.md`, and rewrite `intent-setup/SKILL.md` as a single preferred-model lookup table (with optional T3 `t3_thread_configure` switching when asked) rather than generating per-harness rule files or subagent wrappers.
- **Verified locally:** Removed `~/.claude/rules/intent-models.md` and the six `setup-intent` links, and linked `intent-setup` across `~/.agents/skills`, Claude, Codex, Cursor, Pi, and Antigravity (`41 authored; 243 registry skills`). `npm run verify`, link checks, and paragraph checks pass.

## 2026-12-01 — Link global skills for Antigravity

- **Scope:** Fan `~/.agents/skills` out to `~/.gemini/config/skills` in `scripts/link-skills.sh`, `scripts/check-links.sh`, `scripts/check-links.test.mjs`, and `scripts/README.md` so Antigravity and T3 Code's Antigravity provider discover authored and external skills. Local delivery; preserve unrelated uncommitted work in `agents`.
- **Verified locally:** `scripts/link-skills.sh` linked 40 authored and 242 registry skills across Claude, Codex, Cursor, Pi, and Antigravity (`~/.gemini/config/skills`). `npm run verify` and paragraph checks pass. Live Antigravity session reload in T3 Code requires restarting the agent session or opening a new thread so T3 links `~/.gemini/config/skills` into the provider profile; `~/.gemini/AGENTS.md` and `agents/scripts/setup.js` remain separate in `agents`.

## 2026-12-01 — Intent skills inherit the current model

- **Accepted contract:** Callum explicitly requested all six Intent skills inherit the current chat model, with byte-for-byte upstream originals and prompt bodies preserved. The installed frontmatter changes only the installable `name` and removes `codingAgent` and `model`, including an empty model value. No fixed Fable model or additional preference file is needed.
- **Delivery:** Update the importer, staged/working source checks, existing regression cases, source notices and documentation. Update the existing Friday heartbeat in its original owning chat without changing its schedule or acceptance boundary. Publish Skills, advance the Agents Skills pin, verify the installed copies and complete the authorized commit/push.

- **Verified:** All six upstream hashes and complete prompt bodies remain unchanged. Installed copies across the registry, Codex, Claude, Cursor and Pi contain neither selector. The updated contract fails against the prior importer; the current working and staged source guards reject model/harness reintroduction, other metadata changes and body rewrites. `npm run verify`, paragraph and runtime-link checks pass. A direct `/intent-ui-designer` invocation succeeded using only `claude-fable-5-2`. The original Friday heartbeat now enforces this inheritance contract in its existing owning chat.

## 2026-12-01 — Remove upstream harness selection

- **Direction:** Callum explicitly requested removing Auggie from our version and keeping model choice overridable. Remove `codingAgent` from installed Intent frontmatter, including the Claude-specific value, while preserving every complete upstream original in `references/`. Retain upstream model defaults and every prompt-body byte. This authorizes that additional packaging exception to the earlier name-only contract.
- **Delivery:** Update the generator, source guard, existing regression cases and source notices; publish the scoped Skills change, refresh through the isolated installer and advance the Agents Skills pin. Do not recreate a plugin, change the upstream source or introduce a fixed Fable default.

- **Verified:** All six raw originals and prompt bodies remain byte-identical. `codingAgent` is absent through the shared registry and all four runtimes. The normal verify gate and source regressions pass, including rejection of a reintroduced `codingAgent`. A real Claude CLI session loaded `intent-ui-designer` while using only `claude-fable-5-2`. The original Friday heartbeat retains its existing chat, schedule and acceptance boundary and now permits this codingAgent-only packaging exception.

## 2026-11-30 — Prune the public collection

- **Accepted scope:** Callum approved the assessment's pruning: retain accordion-plan, audible-attention and ui-grammar improvements; leave the two model presets and retired social capture; remove public Pstack-Claude, technical capture and Vana replay skills. Consolidate their useful parts into personal Claude configuration, the KB capture playbook and Vana QA runbook. Correct skill claims that grant dependency-install permission.
- **Delivery:** Publish the scoped Skills and Agents changes, update the Agents Skills pin, and verify current runtime links. Keep KB content local under its Sync owner. Vana's repository requires its normal branch/PR path. Preserve Intent source bytes and its existing heartbeat/plugin retirement.

- **Applied and checked:** The catalogue now has 40 active skills. Removed all three packages and their 15 owned registry/runtime links; moved personal Claude model policy to Agents, technical capture distinctions to the KB playbook, and remaining replay distinctions to Vana's runbook. Shortened audible instructions without changing its helper or tests. The normal verify gate, six verbatim Intent checks, paragraph checks and all four runtime link checks pass. Historical site listings are separate from the current source and installer inventory.

## 2026-11-30 — Reconcile and finish both repositories

- **Authority:** Callum explicitly requested fixing all accumulated changes and leaving Skills and Agents clean and synchronized. This supersedes the earlier local-only delivery boundaries for the current accumulated work. Preserve every accepted local file; do not discard work to achieve a clean status.
- **Cause and route:** Skills is six published commits behind while its working files already contain those releases and additional local work. Align the empty index with the published tree, fast-forward without changing working-file bytes, then verify, commit and publish the remaining additions. Publish Skills first and advance Agents' pinned Skills revision before finishing Agents.
- **Proof boundary:** Keep exact backups until both remotes, clean worktrees, current runtime links, source bytes and replica setup are verified. Git owns final delivery state; installed-content checks own runtime parity.

## 2026-11-30 — Standalone Intent skills

- **User direction:** Check installed standalone and `intent:` copies, then keep the standalone skills; the duplicate plugin adds management without a required capability.
- **Observed before removal:** All six standalone prompts and preserved originals match through the shared registry, Codex, Claude, Cursor and Pi paths. Active plugin 1.0.1 copies also match; unused 1.0.0 source/cache copies still contain the superseded rewrites.
- **Resolved installation:** Removed the Intent registrations and marketplaces in Codex and Claude, the Cursor local plugin and all old Intent plugin caches/source bundles. Fresh Codex and T3 CLI discovery list exactly six standalone `intent-*` skills from the canonical Skills checkout. OpenCode's project-context API returns all six canonical prompt bodies. The five standalone registry/runtime paths retain matching prompts and originals.
- **Owning repair:** Remove the obsolete plugin builder, version field and setup recipe. The canonical six skills, source importer and byte checks remain. The existing Friday heartbeat stays in its original owning chat and follows standalone-only verbatim updates with explicit acceptance before future publication. Preserve unrelated dirty work; the broad link check's separate `stately` conflict remains outside this change.

## 2026-11-30 — Verbatim Intent imports

- **Correction and authority:** Callum explicitly requires every file in `sutterhill/intent-specialists` verbatim as an installable `intent-*` skill and authorizes publishing the repair. This supersedes the 27 November adaptations, including Pele substitution and rewritten role instructions.
- **Contract:** Preserve each complete upstream file byte for byte in its skill's `references/` directory. Generate `SKILL.md` by changing only the frontmatter `name` required by the installer. Preserve every other byte, including descriptions, model/tool metadata, formatting and final newlines. Keep upstream ownership separate from the repository's MIT license.
- **Repair:** Work from the current remote default branch in this isolated checkout; preserve the dirty authoring checkout. Add pinned source hashes and check working files, the staged commit and generated plugin against them. Change the existing Friday check to prepare verbatim imports rather than adaptations; keep its acceptance boundary.
- **Verified locally:** All six complete originals match upstream bytes; generated skills change only the frontmatter name. The old published UI rewrite is rejected. Formatting, catalogue, source checks, four regression cases and seven linker tests pass; staged source checking passes. Canonical sources and Codex, Claude and Cursor plugin registrations are updated to 1.0.1. The existing Friday automation now prepares verbatim imports and retains explicit acceptance before future publication.
- **Proof boundary:** Public availability is established by the repository's isolated publication refresh and the six public detail pages after pushing. The broad local link checker also reports an unrelated existing non-symlink at `~/.codex/skills/stately`; preserve it. Verify the six Intent runtime paths directly rather than changing that separate owner.

## 2026-11-27 — Intent specialist skills

- **Scope:** Publish portable adaptations of all six Sutter Hill specialists from this Skills repository. Use Pele to render diagrams. Keep the original workflows attributed, the active harness's model and permissions in force, and the security review read-only. Package native `intent:` invocations from the same source and check upstream every other week.
- **Delivery:** Prepare the public change from current `main` in an isolated checkout. The authoring checkout contains unrelated changes and stays under its existing ownership. Use original skill text and link to the pinned upstream definitions.
- **Verified result:** Published `9de5e26` to Skills `main`. The isolated public installer and all six Skills.sh detail pages verify. The local skills linker and repo checks pass. Codex and the T3-bundled Codex binary list all six native skills. Claude invoked `intent:ui-designer` in a fresh session, Cursor lists all six in the plugin, Pi lists all six commands, and OpenCode resolves the shared Skills files. Pele 1.13.0 rendered the SVG fixture. The fortnightly Codex check is active and prepares review diffs when the upstream roles change.

## 2026-11-25 — Retire social research capture

- **Decision and scope:** Callum requested removal because manually clipping and renaming a post already takes seconds; the skill demonstrated no useful improvement. Retire the existing skill using this repository's archive convention, remove its catalogue entries and registry/runtime links, and remove the active technical-capture caller. Preserve unrelated work, source notes and the Git index. Local removal only; no commit or publication.
- **Local result:** Archived the skill under `archive/social-research-capture/` and removed its active catalogue entries, caller and five owned links. Formatting, paragraph checks, `npm run verify` and the linker/checker pass. Direct checks confirm absence from the active source, catalogues and registry plus all four runtimes. The archive preserves the rejected work under the repository convention; it is not installed or active. No commit or publication was performed.

## 2026-11-25 — Audible AFK attention

- **Scope and repair:** Add the narrow `audible-attention` skill and macOS helper after exit-zero speech silently produced zero audio. Preserve task permissions; speak only when human attention is needed and continue independent work. Local delivery only, with scoped runtime links; no commit or publication.
- **Next encounter:** The native outside-sandbox command path has a human-confirmed hearing receipt. Helper boundary checks reject empty audio and native failures; a fresh AFK request using the installed skill remains the field check for discovery and correct application.

## 2026-11-24 — Social research capture refinement

- **Scope:** Callum requested “Social research capture” from the named 24 November Computer History summary and its cited events. The canonical skill already exists and is linked into the runtimes; extend that owner with explicit title refinement and requested filing. Preserve all existing dirty work and the index. Local delivery only; no commit, publication, Agents pin change, new captures, or list writes.
- **Evidence and decision:** Read the supplied summary, relevant child summaries and raw 02:50, 03:00 and 05:50 UTC events; compare the resulting source notes and agent-harness list. Keep descriptive titles, verified date disambiguation and optional existing-list filing. Record the user's prefix removal and `E6` as personal choices, not automatic capture actions. The technical capture skill retains detailed technical placement ownership.
- **Local result:** The skill validator and paragraph checker pass. `npm run verify` passes formatting, catalogue consistency and seven link-checker regressions. `scripts/check-links.sh` passes; Codex, Claude, Cursor and Pi resolve this canonical skill through the shared registry. Validation used an already cached PyYAML package because the default Python lacks it; no package was installed. These checks establish packaging and installed discovery, not a fresh live capture. No commit or publication was performed; a new agent task will load the updated body.

## 2026-11-06 — Accordion plan

- Authored `accordion-plan` for short ideation and planning on request. The feedback exposed two independent requirements: remove the prose scaffolding and keep concrete examples that make the proposal intelligible. Preserve links and discuss unapproved proposals before expanding.

## 2026-11-06 — Technical research capture

- **Scope:** Turn the supplied Computer History segment into a local skill for clipping and filing technical sources. The authored skill owns the capture-to-list workflow and the existing social capture skill owns detailed post clipping. Preserve existing catalogue and skill edits. Delivery is local.
- **Decision:** The recording shows two fresh clips and reuse of an existing note after inspecting the linked repository. The saved notes establish the exact titles and dated list placement. Keep filing separate from changing source processing state, personal ratings, or writing synthesis.

## 2026-11-03 — Social research capture

- **Scope:** Callum requested a reusable skill from the named Computer History summary and its cited events. Author `social-research-capture/` in the canonical Skills repository, update the existing catalogues, and expose it through the existing local registry and runtime links. Preserve the unrelated UI-grammar work and existing index. Local delivery only; no commit, publication, Agents pin change, or new social-source capture.
- **Decisions:** Preserve the observed X History → individual post → Web Clipper → Obsidian loop. Selection stays with the user unless delegated. Current vault instructions own capture policy; the skill adds duplicate checks, source/context distinctions, verified destinations, and honest capture coverage. A linked repository remains a research source, not an installation instruction. The supporting reference records event IDs and separates observed behavior from recommendations.
- **Local result:** Created the canonical skill, its recorded-workflow reference and Codex display metadata, and the two catalogue entries. The skill validator, paragraph checker and existing registry/runtime link checker pass; Codex, Claude, Cursor and Pi resolve the authored skill through the shared registry. These checks establish packaging and discovery only; the new skill has not yet been exercised on a fresh live capture.

## 2026-11-03 — Approved UI learning contrasts

- **Scope:** Apply the third change from the [October conversation review](obsidian://open?vault=kb-2026&file=wiki%2FHuman-agent%20learning%20across%20Homebase%20%E2%80%94%20Research%20E7%2F2026-11-02-conversation-feedback-review) locally. Extend the existing `ui-grammar` feedback case study with copy-fit versus typography override and source-attributed feedback contrasts; route to those examples from the existing skill pointer and catalogue description.
- **Boundary:** Preserve the earlier action-feedback case and current component authority. The multi-source placement remains a historical anticipated constraint, not implementation proof. No new skill, registry, product code, installation, commit or publication is authorized. Use in a later ordinary UI task remains unobserved.

## 2026-11-02 — Complete accumulated Skills changes

- **Authorized delivery:** Callum requested reconciling the remaining local work, committing it in coherent groups and pushing it, with a clean Skills checkout. The groups are Markdown paragraph guidance and its checker; Pi runtime links and documentation; Homebase Playbooks references; deliberate learning capture and its catalogue entries; and goal-aware next-action guidance in `so-what`.
- **Current state:** Breadboard and the verbatim product-description import were published in `79047e1` and `417155a`. Both passed the isolated installer refresh and visible skills.sh checks. The imported product-description files retain all nine pinned checksums. The paragraph skill and its Python checker are being delivered together; neither was included in those earlier commits.
- **Learning boundaries:** The daily trial closed on 27 October 2026; capture now states that closure. Per-turn capture, injection, hooks and their checker remain retired. Deliberate capture, named-chat backfill and optional capture within task authority remain available. This publication adds no schedule or activation.
- **History and remaining boundary:** The dated entries below describe their original local delivery and proof limits. This entry supersedes their local-only status for the Skills files included in this delivery. Other repositories, historical runtime experiments and KB content are unchanged. Advancing the separate Agents Skills pin is outside this Skills-only delivery; other computers using that pin still need its normal update before receiving these versions.

## 2026-11-02 — Verbatim product-description import

- **Scope:** Callum requested verbatim global placement of Steve Ruiz's skill from the KB note and cross-computer management outside `.skill-lock.json`. Preserve the original skill and all eight support files at the note's pinned gist revision; no host adaptation or workflow rewrite. Local installation only; preserve unrelated dirty work and the index.
- **Owner:** `product-description/` in Skills carries the exact original files; its separate notice owns source revision, checksums and the existing pinned-setup distribution route. The repository formatter excludes imported source. Catalogue entries follow the existing local-only addition convention. No external-lock entry, upstream installer execution, commit, push or Agents pin change.
- **Resolved local result:** All nine files match the pinned originals byte for byte, including through Codex, Claude, Cursor and Pi links. `npm run verify`, the metadata paragraph check, the Skills link checker, Agents `skills:check` and `runtime:check` pass. The external lock is unchanged. Skills publication completed on 2 November 2026 in `417155a`; the separate Agents Skills pin remains unchanged. The original local installation checks above remain historical evidence.

## 2026-10-31 — Breadboard skill

- **Scope:** Callum authorized a portable breadboard skill, reuse of Unity #1957's viewer, a new workflow and subsequent-change trial, and local delivery only. Added `breadboard/`, its catalog entry and runtime links without committing or publishing. Preserve the checkout's existing unrelated dirty work.
- **Shape:** Keep one editable graph with selectable stories and requirements, code/intent/proof references on its blocks, and a dependency-free render/check command. The exact viewer assets are pinned to `6e7d27377e98184629a54f4c779a7ed9d266e51e`. An explicit generator adaptation supports local source links and bounded byte checks. A loopback helper displays code as text. The original reuse was local. Callum later authorized repository publication on 2 November 2026; `breadboard/NOTICE.md` records provenance and distribution terms.
- **Proof:** Independent agents mapped Stake migration entry at `c7c5b82` and maintained it after the real `4c25f8b` source change in isolated snapshots. A cold reader found a missing surviving ordinary-form connection path; the map now includes it in both views while retaining original identities and unresolved code/intent discrepancies. The updated bundle has 53 matching source references. Thirteen public CLI cases pass; disabling root confinement in a disposable copy makes both relevant controls fail. The derived renderer produces exact matching HTML for both original Unity boards. Product/wallet/deployment behavior was not exercised.
- **Local result:** Canonical source is `breadboard/`, linked through the existing registry into Codex, Claude, Cursor and Pi. The build bundle under `~/.codex/visualizations/2026/10/31/01a18f41-96f5-77e3-85d2-eaf63f27b39f/breadboard-build/` owns maps, screenshots and proof reports. Its `RESULT.md` records completion checks. The built-in Python skill validator lacks PyYAML here; installed YAML parsing, reference checks and the repository verifier supply structural validation. The initial build made no product or Unity #1957 source changes. Skills publication later completed on 2 November 2026 in `79047e1`, followed by the distribution metadata in `417155a`.

## 2026-10-26 — Reframe and the prompt collection

- **Local scope:** Keep one general `reframe` skill. The existing KB prompt collection owns exact wording and sources; the skill selects and develops a fitting perspective, with its existing families as optional supporting material. Preserve unrelated dirty work and the public website’s separate owner.
- **Resolved wording:** Astra’s read sharpened the Luu lens from options already ruled out to possibilities that never occur to us, assessed against present capabilities and present worth. The labelled adaptation lives in the canonical collection; application context stays in the skill. No publication requested.

## 2026-10-24 — Scrawl runtime links

- **Scope:** Correct Scrawl's link-check warning without changing skill content; commit and push only the checker repair and dependent Agents distribution records. Preserve existing dirty work in both repositories.
- **Decision:** The relative Claude link resolves correctly, but the checker compares literal path strings. Compare the resolved parent directory and entry name, keeping the canonical-registry boundary; add only the missing Scrawl links in the other three runtimes. Publish the checker through the Agents Skills pin and retain Scrawl's existing recorded tree.
- **Resolved decision:** Keep the valid relative Claude link and the skill body intact, fill only the missing runtime links, and make equivalent registry paths valid without permitting direct authored-source bypasses. The portable pin carries the checker fix; unrelated Pi integration and skill edits remain outside this delivery.

## 2026-10-19 — Gwern and the canonical prompt list

- **Resolved local scope:** Callum approved linking the KB prompt list from Learning and adding Gwern to `reframe`. `agentification-5` routes to the KB entry that owns the original and tightened wording; the skill owns selection and application. Consider arrangements that make delegation worthwhile, while keeping the free-human counterfactual distinct from execution proof. No duplicate collection or new Playbook; this change remains local.

## 2026-10-16 — Quiet capture integration

- **Resolved local integration scope:** After Callum's one setup restart, an ordinary existing-chat correction automatically reached the existing importer and readable case page. A separately authorized ordinary source-check request in another existing chat received that case before its answer. The capture skill retains evidence and interpretation ownership. Delegated requests remain distinct from human acceptance. The original no-tool delegated reply received no fresh case context, so every-turn retrieval remains unproved; the Learning evaluation retains that failure. The retired visible prompt remains disabled, and this work remains local.

## 2026-10-15 — KB-owned Playbooks

- **Resolved migration scope:** `learning-loop` and `learning-playbook` resolve their assessment owners through configured Homebase at `Learning/Playbooks`, retaining missing-owner reporting and the existing approval boundary. The KB owns the library; these skills remain the executable procedures. This migration is local only and preserves unrelated skill work.

## 2026-10-15 — Reframe first version

- **Resolved scope:** `reframe` owns a sourced question collection and a procedure for the agent, human or dialogue to develop a different approach. Felix’s four distinctions, deeper without bigger and creative exploration remain distinct. The existing Homebase cases and capture workflow retain their owners and record shape; question IDs and wording fit existing case cues. The KB Skill record and Learning entrance provide discovery. Source-derived questions remain candidates; no replacement corpus, classifier activation or publication is implied.

## 2026-10-14 — Shared learning capture

- **Resolved scope:** The global `capture-learning` skill owns explicit interpretation and readable-page completion; the existing Agents helper owns source preservation, schema validation and append history. The KB retains the shared corpus through `Homebase/Learning`. The independent Unity chat trial produced a reviewed candidate case with historical acceptance and a valid runtime exception. Unity remains read-only evidence. Hook activation, classifier inference and publication remain separate work. Existing catalogue and instruction edits are preserved.

## 2026-10-07 — Finish and rejection-check ownership

- **Resolved locally:** Callum requested connecting real completion and settled-correction enforcement to the learning workflow. The always-on outcome rule owns completing the requested result across dependent use boundaries; `/so-what` explains that result and carries necessary already-authorized work through rather than offering it back. `/learning-loop` puts mechanically decidable settled corrections into the nearest existing rejection check and verifies valid cases, while judgment-dependent decisions retain real acceptance criteria.
- **Boundary:** improve existing owners rather than add another finish skill or workflow. Structural checks are not proof of matching the request or behavioral improvement. The KB distillation owns the practical map and the next organic observation; no Vana implementation or speculative check was added.

## 2026-10-07 — Learning skill command names

- **Resolved locally:** Callum explicitly confirmed actual learning-family invocation names. Rename `knowledge-handoff` to `learning-save` and `knowledge-promotion-review` to `learning-playbook`; keep `learning-loop`. Update directory/frontmatter names, catalogues, owned callers and registry/runtime links together. Preserve the existing review and approval boundary: `/learning-playbook` assesses reusable candidates and does not automatically publish governing material.
- **Carry forward:** the existing KB distillation owns the phase assessment and pending next organic research-capture observation. This rename supersedes the earlier label-only decision; it does not add another workflow or claim unprompted capture works.

## 2026-10-07 — Learning roles and vault-wrapper retirement

- **Resolved locally:** Callum approved retiring `obsidian-vault` and consolidating its remaining capture-routing responsibility into global `knowledge-handoff`. Preserve the retired body in archive per repository convention; remove active catalogue/grouping entries and only the four confirmed owned runtime/registry links. Handoff now explicitly resolves a live Obsidian content root, including a vault nested inside a tooling checkout.
- **Superseded naming decision:** catalogue labels alone missed Callum's request for memorable invocation names. Callum confirmed the actual `/learning-save`, `/learning-loop`, `/learning-playbook` family; the rename below supersedes keeping the previous names.

## 2026-10-07 — Catalogue order

- **Resolved locally:** README and website configuration now agree on groups and ordered active entries. Code quality starts with react-feature-composition and react-build-lens; knowledge-handoff follows so-what and learning-loop. Public skills.sh visibly sorts within groups by install counts and exposes no manual-order field; historical entries remain separate. The completed review in chat 01a113a5-aaa9-72e3-af8f-dfca50113da0 renamed friction-to-proof to friction-inquiry, revised it around understanding spoken or rough accounts, and placed it in a separate Sensemaking group at Callum’s request.

## 2026-10-07 — Publication boundary

- **Resolved:** Callum approved a repository-owned publication procedure after README cleanup missed website configuration and refresh. AGENTS points to scripts/README; catalogue checking owns agreement between active skills, install commands and website groups. Local proof and pushed-source proof remain distinct from cached public-page verification; historical install listings are not assumed removable through grouping. Follow-up adds a staged-snapshot commit gate and one isolated refresh command with cleanup and an explicit verification-pending report.

## 2026-10-07 — Catalogue cleanup

- **Resolved:** Callum requested deleting the eight plan lifecycle skills and their published entries. Callum subsequently retired unused plan-optimizer and roughdraft to archive; build-loop-plan and ralph-iteration remain. One README catalogue now owns descriptions and installation commands; testing is archived as superseded by test-audit, with that note at the archived owner and neither skill mentioned in README. Merged archive-unsure into archive and reduced installer-grouping research to a plain docs note, removing its public catalogue section.

## 2026-10-02

- **Resolved:** Adopted the agreed GPT-6.1 Sol, GPT-6 Astra and GPT-6 Luna role split in the Codex compatibility table. Reserve max effort for unresolved difficult work or explicitly exhaustive review. Cursor preferences and upstream Pstack retain their existing owners. This routing supersedes the overlapping remote table amendment.

## 2026-10-01

- **Delivery authorized:** Callum requested reconciling and pushing the local Homebase entry-point commit with the remote Poteto opt-out fix. Preserve both histories and the pending runtime-topology record; format the worklog, run the narrow Poteto test and repository completion checks, then push the reconciled branch.

## 2026-09-30

- **Poteto linked opt-out resolved:** linked `Poteto Mode` invocations followed by `off` now persist inactive state. The regression failed for both linked forms before the fix; all seven focused hook tests pass afterward, including existing activation and exact-command behavior. Repository formatting passes. No IDE diagnostics or Python formatter/linter surface is available. Unrelated dirty work is preserved; Callum subsequently authorized committing and pushing this slice.

- **Runtime topology repaired:** the authored linker was blocked before writing because four regular Claude Plannotator directories occupied managed names. Preserved those stale copies at `~/.claude/skills-backup-20260930-plannotator`, then reran the repository-owned linker. All 35 authored skills, including the eight missing plan/learning skills, now register through `~/.agents/skills`; the 152-skill Claude, Codex, and Cursor topology check passes. No skill sources changed and no commit or push was requested.

## 2026-09-25

- **Pstack Codex routing:** Callum rejected GPT-6 Sol after poor real-world results. `reflect judgment, divergent, synthesizer` uses `gpt-6-astra` at `xhigh`; upgrade the existing Luna tier to `gpt-6-luna` at `high` for feature/refactor, exploration/investigation/swarm, and the fourth panel lane. Retain every other route. No staging, commit, or push requested.

## 2026-09-20

- **Homebase report shape:** group current tasks under one project/owner header rather than repeating the project on each line. Preserve exact linked titles and statuses; include an explicit PR number or Linear code in the terse work description when the registry or recent turns provides one. No lifecycle changes.

## 2026-09-18

- **Post-merge commit authorised:** Callum requested a local commit of `plan-spec`, `plan-sync`, README and this log, superseding the earlier no-commit boundary for those files. The separate agents-repo routing change remains uncommitted; no push requested.

- **Acceptance correction:** Callum approved aligning closure with the original prompt: satisfy the agreed scope and Done when, without a universal extra user sign-off. Preserve any explicitly required review and deferred review follow-up. Next: tighten `plan-spec` and `plan-sync`, then format and validate; no commits or pushes.
- **Acceptance correction resolved:** both skills now use the agreed completion check; required acceptance remains explicit, while satisfied merged-delivery plans close without another sign-off. Deferred follow-up review stays recorded. Structural validation and runtime-link checks pass; no staging, commits or pushes.

- **Post-merge reconciliation:** fix the shared plan trigger after the reported PR #26 merge left its plan stale. Own `plan-spec`, `plan-sync`, catalog discovery and a narrow global route in agents; Vana is read-only context. Preserve unfinished outcomes and the user's deferred visual review. No automation, CI gate, installed external-skill edits, commits or pushes. Next: validate the lifecycle cases, format, and verify runtime links and global instruction parity.
- **Post-merge resolved:** canonical sources and global routing updated; formatting, structural validation, runtime links and instruction parity pass. Static walkthrough covers accepted merged scope, partial delivery, independent future outcomes, deferred visual acceptance and read-only reports. Fresh-agent behavior on a real merge remains unproved. Vana and installed external skill bodies were not edited; changes remain unstaged and uncommitted.

- **Plan provenance steer:** Callum requested Arslan's recap prompt verbatim as the primary reference for deriving and revising the plan skills. Keep it beside `plan-spec`, clearly attributed and linked from the skill. Preserve the distinction between the quoted source and the current operating rules; LL remains outside this plan system. This slice does not authorize commits or a new history review.
- **Plan provenance resolved:** the reference preserves the supplied prompt and links the initial derivation evidence, with its Unity/Vana sampling limits explicit. `plan-spec` routes skill creation, revision and assessment to it. Formatting and installed runtime-link checks passed; no staging or commit.
- **Plan provenance commit:** Callum subsequently authorized a local commit of this update, including the untracked shared `plan-spec` prerequisite, its reference, attribution and catalog entry. The seven operational skills and their pending catalog/worklog entries remain outside this commit; no push requested.

- **LL objective:** Callum requested global `learning-loop` (LL), backed by a Playbooks assessment method. Earlier proposals confused the learning's local destination with the reusable procedure's owner. Preserve the existing plan-skills work; LL does not change those skills or global policy.
- **LL goal steer:** Callum identified the success measure as a subsequent agent finding and correctly applying the decision without him repeating it: better work with fewer interventions. Make that the opening goal and judge later work against it. The original eight Stake findings need owner-by-owner assessment, not automatic duplication as new rules.
- **LL resolved:** skill and assessment playbook are authored; structural validation, repository formatting and installed runtime/reference links pass. The Stake retro task read the installed skill and followed its companion link, confirmed the ownership split and usability, and found no blocking correction. Independent behavioral improvement remains unproved; the Playbooks queue owns the next organic check. Callum authorized scoped local commits for LL in skills and Playbooks; no push requested.

- **Objective:** tailor the plan lifecycle skills to Callum's observed Unity Surfaces work, using June–September Git/PR, ticket and conversation evidence before authoring. Skills live here; Unity owns its local plan profile and evidence. User approved one sequence with lowest suitable model efforts.
- **Boundary:** preserve both checkouts and existing dirty work. No staging, commits, pushes, ticket changes or sent messages. Install authored skills through the existing linker; use a temporary workspace for the fictional walkthrough.
- **Resolved implementation:** eight skills are authored and linked. Structural validation, whole-repo formatting and runtime links pass. An independent local walkthrough preserved unrelated work, kept status read-only, waited for fictional acceptance before closing, and proposed no unsupported retro rule. Remote dispatch/PR/deployment behavior was not exercised.
- **Commit correction:** Callum explicitly requested committing the complete new plan system. The earlier provenance-only split was too narrow. Commit all seven remaining operational skills and their catalog entries, completing the package alongside the already committed `plan-spec`. This supersedes the initial no-commit boundary and pending local review gate; no push requested. Unity's local profile and research remain owned by its repository.

## 2026-09-17

- **Correction:** `react-build-lens` treated Next bundled docs as a substitute for `react-feature-composition`, and listed composition in a "do not substitute / do not load" pair with `next-best-practices`. Agents collapsed that into "composition is barred in Next apps." The skill's own composition skill is for React or Next.js.
- **Decision:** Give each owner a positive job. Next docs own runtime (`use client`, RSC, routing, data fetching, metadata, rendering). Composition owns feature folders, controllers, models, views, services, selectors, including in Next. "Read Next docs first" means order. Delete every "do not load composition" / "non-Next React only" line rather than adding a ban-of-the-ban.
- **Resolved:** Description, Rule, cold-agent, Framework Check, selector, and workflow step 2 now pair runtime then ownership. No remaining "do not load composition" line. Prettier check passed. Reload a new agent task to pick up the linked skill.
- **Resolved follow-up:** Pruned the redundant pairing in `react-build-lens`. `react-feature-composition` now selects related skills by observed concern and treats `next-best-practices` as an explicitly requested optional checklist using the current source. The runtime/ownership split and existing skill edits remain intact.

## 2026-09-07

- **Resolved:** published `pstack-codex` from this authored-skills repo while the agents repo retains only the external Pstack reference. The adapter, session-mode hook, and six tests passed structural validation and runtime link checks. Python bytecode remains ignored. No follow-up remains for this slice.

- **Resolved:** `thread-homebase` audit fixes passed formatting and structural validation; the requested task was notified to reload the method.

- **Decision:** simplify `thread-homebase` after the approved audit: retain exact titles, owner distinctions, and evidence-based status; remove automatic task lifecycle changes, duplicated heartbeat instructions, and embedded review cadence. Send the validated update to task `01a04126-4e46-75c0-bf6f-bb4b8bb2ffb0`.

- **Correction:** Callum rejected the fixed model hierarchy and the subsequent advisor-only interpretation. Astra should judge the work and delegate to any suitable model, including Astra. Simplify the skill using Eric's Mind note; preserve useful handoff context and completion responsibility without a staffing recipe.

- **Resolved:** the skill and provenance now live here, with a README entry. The documented linker passed its topology check for Codex, Claude, and Cursor. The former source path is now the registry symlink, not a duplicate.
- **Decision:** Callum requested moving `orchestrate-astra`, including its provenance, from the agents registry into this canonical skills repo and making it globally available using the documented linker. This supersedes the earlier local-source exception. Next: move, catalogue, format, and link.
- **Resolved:** `ask-astra` is created, catalogued, and linked into Codex, Claude, and Cursor. Structural validation, repository formatting, and link checks passed. No additional workflow or commit introduced.
- **Decision:** add `ask-astra` as a separate, small advisor skill. Sol retains ownership; Astra gets a bounded read-only question with fresh context. Keep the approved draft without fixed effort, mandatory review loops, or extra scaffolding. Next: validate and link the canonical authored source.

## 2026-09-04

- Completed correction: `friction-to-proof` had been over-triggering on any angry technical or product complaint. Its public description, body, and README catalogue entry now limit it to anger at teammates or interpersonal workplace conflict and explicitly exclude coding, debugging, repository/tool failures, agent-process failures, and ordinary technical/product critique.
- Verification: full Prettier and the skill validator passed. Agents, Codex, Cursor, and Claude all resolve `friction-to-proof` to this exact canonical source. Repo-wide `check-links.sh` still stops on an unrelated pre-existing `narrow-react-prop-types` runtime target; this change left it untouched.

## 2026-09-02

- Added `knowledge-promotion-review`, a read-only evidence classifier for deciding whether cross-repository learning stays local or becomes a domain or cross-domain candidate. In blinded isolated replays, it matched the baseline on an easy deterministic-fix case and materially improved a harder cross-domain case by requiring guided/unguided behavioral testing, a counterexample, and artifact inspection before promotion.

## 2026-08-31

- Added a Codex-only compatibility layer for pstack model routing and collaboration-agent calls. Cursor continues to own its generated `~/.cursor/rules/pstack-models.mdc`; third-party pstack bodies and installations remain untouched. A fresh isolated Codex `/how` request automatically loaded both `pstack-codex` and `how`, then selected `gpt-5.6-luna` at `high` for the hypothetical explorer without spawning agents or changing the fixture.
- Added thread-scoped Poteto persistence for Codex through an idempotently installed `UserPromptSubmit` hook. State is keyed by Codex session and records `active` or `inactive`; the inactive tombstone overrides earlier injected context. Separate threads remain untouched.

## 2026-10-07

- **Resolved:** Callum chose one global `knowledge-handoff`, defaulting to the established local KB even from repository chats, with a folder question when unavailable. Preserved the KB copy's current AGENTS/completion wording; removed its duplicate and local Claude link. Existing project contracts retain their owners; the KB preserves the knowledge and pointers.
