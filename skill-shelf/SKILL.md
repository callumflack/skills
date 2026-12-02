---
name: skill-shelf
description: Search and load skills from the cold shelf (`~/.agents/shelf/`) or mount a pack into a repository. Use when a needed domain skill (Cloudflare, Swift, animations, Vercel, Cursor) is not active globally, or for `/skill-shelf`.
---

# Skill shelf

Search installed skills stored on the cold shelf (`~/.agents/shelf/`) without loading them globally into every chat, read a matching `SKILL.md` on demand, or mount a skill or pack into a single repository's `.agents/skills/`.

## Commands

Run the helper from `~/.agents/skills/skill-shelf/scripts/shelf.mjs` (pass `--help` for flags):

```sh
node ~/.agents/skills/skill-shelf/scripts/shelf.mjs list
node ~/.agents/skills/skill-shelf/scripts/shelf.mjs search <query>
node ~/.agents/skills/skill-shelf/scripts/shelf.mjs mount <skill-or-pack> --repo <path> --local
node ~/.agents/skills/skill-shelf/scripts/shelf.mjs unmount <skill-or-pack> --repo <path>
```

## Workflow

1. When the user asks for a domain skill that is not active globally, run `search <query>` (or `list` to browse packs).
2. Read the returned `~/.agents/shelf/<skill>/SKILL.md` directly and follow it for the current task. Loading a shelved skill keeps existing task and repository permissions in force.
3. When a repository uses a pack regularly and needs its skills in `/` and `$` autocomplete inside that repo, run `mount <skill-or-pack> --repo <path> --local`. Passing `--local` adds the mounted symlinks to `.git/info/exclude` so the repository stays clean; omit `--local` only when the user intends to share the mount.
4. Use `unmount <skill-or-pack> --repo <path>` to remove shelf-owned symlinks cleanly; non-shelf files and directories are always preserved.
5. Never modify files inside `~/.agents/shelf/`. External skills on the shelf are hash-verified against `agents/.agents/.skill-lock.json`.
