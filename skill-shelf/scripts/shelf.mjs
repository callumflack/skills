#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";

const home = homedir();
const shelfDir = resolve(
  process.env.SHELF_DIR || join(home, ".agents", "shelf"),
);
const manifestPath = resolve(
  process.env.SHELF_MANIFEST || join(dirname(shelfDir), ".skill-shelf.json"),
);

function usage() {
  console.log(`Usage:
  shelf.mjs list
  shelf.mjs search <query...>
  shelf.mjs mount <skill-or-pack> [--repo <dir>] [--local]
  shelf.mjs unmount <skill-or-pack> [--repo <dir>]`);
}

function safeLstat(target) {
  try {
    return lstatSync(target);
  } catch (error) {
    if (error.code === "ENOENT") return undefined;
    throw error;
  }
}

function loadManifest() {
  if (!existsSync(manifestPath)) return { packs: {} };
  const parsed = JSON.parse(readFileSync(manifestPath, "utf8"));
  return { packs: parsed.packs ?? {} };
}

function parseFrontmatter(content, fallbackName) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { name: fallbackName, description: "" };
  const fm = match[1];
  const name = (
    fm.match(/^name:\s*["']?([^"'\r\n]+)["']?/m)?.[1] ?? fallbackName
  ).trim();
  const descMatch = fm.match(
    /^description:\s*(?:[>|]-?\s*\r?\n)?([\s\S]*?)(?:\r?\n[a-zA-Z_-]+:|$)/m,
  );
  const description = (descMatch?.[1] ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^["']|["']$/g, "");
  return { name, description };
}

function loadShelfSkills() {
  const { packs } = loadManifest();
  const packBySkill = new Map();
  for (const [packName, pack] of Object.entries(packs)) {
    for (const skill of pack.skills ?? []) packBySkill.set(skill, packName);
  }
  if (!existsSync(shelfDir)) return { packs, skills: [] };
  const skills = [];
  for (const entry of readdirSync(shelfDir).sort()) {
    if (entry.startsWith(".")) continue;
    const dir = join(shelfDir, entry);
    const skillMd = join(dir, "SKILL.md");
    if (!existsSync(skillMd)) continue;
    const { name, description } = parseFrontmatter(
      readFileSync(skillMd, "utf8"),
      entry,
    );
    skills.push({
      dirName: entry,
      name,
      description,
      pack: packBySkill.get(entry) ?? "unpacked",
      path: skillMd,
    });
  }
  return { packs, skills };
}

function cmdList() {
  const { packs, skills } = loadShelfSkills();
  const byPack = new Map();
  for (const skill of skills) {
    if (!byPack.has(skill.pack)) byPack.set(skill.pack, []);
    byPack.get(skill.pack).push(skill.dirName);
  }
  if (!skills.length) {
    console.log(`Shelf is empty (${shelfDir}).`);
    return;
  }
  console.log(`Cold shelf: ${skills.length} skills in ${shelfDir}\n`);
  for (const [packName, names] of [...byPack.entries()].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const desc = packs[packName]?.description;
    console.log(
      `${packName} (${names.length})${desc ? ` — ${desc}` : ""}\n  ${names.join(", ")}\n`,
    );
  }
}

function cmdSearch(terms) {
  const query = terms.join(" ").trim().toLowerCase();
  if (!query) {
    console.error("error: provide a search query");
    process.exit(1);
  }
  const tokens = query.split(/\s+/).filter(Boolean);
  const { skills } = loadShelfSkills();
  const ranked = [];
  for (const skill of skills) {
    const nameL = skill.dirName.toLowerCase();
    const packL = skill.pack.toLowerCase();
    const descL = skill.description.toLowerCase();
    const haystack = `${nameL} ${packL} ${descL}`;
    if (!tokens.every((token) => haystack.includes(token))) continue;
    let score = 0;
    if (nameL === query) score += 100;
    else if (nameL.includes(query)) score += 60;
    if (packL === query || packL.includes(query)) score += 30;
    for (const token of tokens) {
      if (nameL.includes(token)) score += 20;
      if (packL.includes(token)) score += 10;
      if (descL.includes(token)) score += 5;
    }
    ranked.push({ score, skill });
  }
  ranked.sort(
    (a, b) =>
      b.score - a.score || a.skill.dirName.localeCompare(b.skill.dirName),
  );
  if (!ranked.length) {
    console.log(`No shelf skills matched "${query}".`);
    return;
  }
  for (const { skill } of ranked.slice(0, 20)) {
    console.log(
      `- ${skill.dirName} [${skill.pack}] (${skill.path})\n  ${skill.description}`,
    );
  }
}

function resolveTargets(target) {
  const { packs, skills } = loadShelfSkills();
  if (packs[target]) {
    const present = new Set(skills.map((s) => s.dirName));
    return (packs[target].skills ?? []).filter((name) => present.has(name));
  }
  if (skills.some((s) => s.dirName === target)) return [target];
  console.error(`error: unknown shelf skill or pack: ${target}`);
  process.exit(1);
}

function parseRepoArgs(rest) {
  let repo = process.cwd();
  let local = false;
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === "--repo" && rest[i + 1]) {
      repo = resolve(rest[++i]);
    } else if (rest[i] === "--local") {
      local = true;
    } else {
      console.error(`error: unknown option: ${rest[i]}`);
      process.exit(1);
    }
  }
  return { repo, local };
}

function gitExcludePath(repo) {
  try {
    const out = execFileSync(
      "git",
      ["rev-parse", "--git-path", "info/exclude"],
      { cwd: repo, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    return out ? resolve(repo, out) : undefined;
  } catch {
    return undefined;
  }
}

function cmdMount(target, rest) {
  const { repo, local } = parseRepoArgs(rest);
  const names = resolveTargets(target);
  const destRoot = join(repo, ".agents", "skills");
  const realShelf = existsSync(shelfDir) ? realpathSync(shelfDir) : shelfDir;

  // Preflight every destination before writing any link.
  for (const name of names) {
    const link = join(destRoot, name);
    const info = safeLstat(link);
    if (!info) continue;
    if (!info.isSymbolicLink()) {
      console.error(`error: preserving non-symlink at ${link}`);
      process.exit(1);
    }
    const resolvedTarget = resolve(dirname(link), readlinkSync(link));
    const expected = join(shelfDir, name);
    const expectedReal = join(realShelf, name);
    if (resolvedTarget !== expected && resolvedTarget !== expectedReal) {
      console.error(`error: preserving foreign symlink at ${link}`);
      process.exit(1);
    }
  }

  mkdirSync(destRoot, { recursive: true });
  for (const name of names) {
    const link = join(destRoot, name);
    const src = join(shelfDir, name);
    if (safeLstat(link)) unlinkSync(link);
    symlinkSync(src, link);
  }

  let excluded = 0;
  if (local) {
    const excludeFile = gitExcludePath(repo);
    if (excludeFile) {
      mkdirSync(dirname(excludeFile), { recursive: true });
      const existing = existsSync(excludeFile)
        ? readFileSync(excludeFile, "utf8").split(/\r?\n/)
        : [];
      const lineSet = new Set(existing);
      const additions = [];
      for (const name of names) {
        const entry = `.agents/skills/${name}`;
        if (!lineSet.has(entry)) {
          additions.push(entry);
          lineSet.add(entry);
        }
      }
      if (additions.length) {
        const prefix =
          existing.length && existing[existing.length - 1] !== "" ? "\n" : "";
        writeFileSync(
          excludeFile,
          existing.join("\n") + prefix + additions.join("\n") + "\n",
        );
        excluded = additions.length;
      }
    }
  }

  console.log(
    `ok: mounted ${names.length} skill(s) into ${destRoot}${local ? ` (${excluded} added to .git/info/exclude)` : ""}`,
  );
}

function cmdUnmount(target, rest) {
  const { repo } = parseRepoArgs(rest);
  const names = resolveTargets(target);
  const destRoot = join(repo, ".agents", "skills");
  const realShelf = existsSync(shelfDir) ? realpathSync(shelfDir) : shelfDir;
  let removed = 0;
  const removedEntries = new Set();

  for (const name of names) {
    const link = join(destRoot, name);
    const info = safeLstat(link);
    if (!info || !info.isSymbolicLink()) continue;
    const resolvedTarget = resolve(dirname(link), readlinkSync(link));
    if (
      resolvedTarget === join(shelfDir, name) ||
      resolvedTarget === join(realShelf, name)
    ) {
      unlinkSync(link);
      removed++;
      removedEntries.add(`.agents/skills/${name}`);
    }
  }

  const excludeFile = gitExcludePath(repo);
  if (excludeFile && existsSync(excludeFile) && removedEntries.size) {
    const lines = readFileSync(excludeFile, "utf8").split(/\r?\n/);
    const filtered = lines.filter((line) => !removedEntries.has(line));
    if (filtered.length !== lines.length) {
      writeFileSync(excludeFile, filtered.join("\n"));
    }
  }

  console.log(`ok: unmounted ${removed} shelf skill(s) from ${destRoot}`);
}

const [cmd, ...args] = process.argv.slice(2);
if (!cmd || cmd === "--help" || cmd === "-h") {
  usage();
} else if (cmd === "list") {
  cmdList();
} else if (cmd === "search") {
  cmdSearch(args);
} else if (cmd === "mount") {
  if (!args[0]) {
    console.error("error: specify a skill or pack name to mount");
    process.exit(1);
  }
  cmdMount(args[0], args.slice(1));
} else if (cmd === "unmount") {
  if (!args[0]) {
    console.error("error: specify a skill or pack name to unmount");
    process.exit(1);
  }
  cmdUnmount(args[0], args.slice(1));
} else {
  console.error(`error: unknown command: ${cmd}`);
  usage();
  process.exit(1);
}
