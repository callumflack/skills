---
name: shelf
description: Search, list, load, or mount skills from the cold shelf (`~/.agents/shelf/`). Use when a needed domain skill (Cloudflare, Swift, animations, Vercel, Cursor) is not active globally, or for `/shelf`.
---

# Shelf

Browse, load, or mount installed skills stored on the cold shelf (`~/.agents/shelf/`) without loading them globally into every chat.

## Commands

Run the helper from `~/.agents/skills/shelf/scripts/shelf.mjs` (pass `--help` for flags):

```sh
node ~/.agents/skills/shelf/scripts/shelf.mjs list
node ~/.agents/skills/shelf/scripts/shelf.mjs status --repo "$(pwd)"
node ~/.agents/skills/shelf/scripts/shelf.mjs search <query> [--all]
node ~/.agents/skills/shelf/scripts/shelf.mjs mount <skill-or-pack> --repo "$(pwd)" --local
node ~/.agents/skills/shelf/scripts/shelf.mjs unmount <skill-or-pack> --repo "$(pwd)"
```

## How to respond

1. **Bare `/shelf` (no arguments):** Immediately run `list` and `status --repo "$(pwd)"`, show a compact scannable list of all packs, skill counts, and anything mounted in this repo, and ask one direct line: reply with a pack name to list every skill in it, a topic or task to run one now, or `mount <pack>` to add its skills to `/` and `$` autocomplete in this repo. Never return an empty reply.
2. **`/shelf <pack>` (for example `/shelf cloudflare`):** Run `search <pack>` (pack queries return every skill with no cap), list all skills with 1-line descriptions, and offer to load one now or run `mount <pack>` in this repo.
3. **`/shelf mount <skill-or-pack>` or `/shelf unmount <skill-or-pack>`:** Run `mount <target> --repo "$(pwd)" --local` (or `unmount`), report the exact skills linked/unlinked under both `.agents/skills/` and `.claude/skills/`, and remind the user to refresh or open a new session if `/` or `$` autocomplete has already cached the list. Passing `--local` writes to `.git/info/exclude` so Git stays clean.
4. **`/shelf <query>` with a task or topic:** Run `search <query>`, read the matching `~/.agents/shelf/<skill>/SKILL.md` directly, and carry out the task in the same turn while keeping existing task and repository permissions in force.
5. **Never edit `~/.agents/shelf/` directly:** External skills on the shelf are hash-verified against `agents/.agents/.skill-lock.json`.
