import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export function renameSkill(source, name) {
  const text = source.toString("utf8");
  const header = text.match(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/)?.[0];
  if (!header || (header.match(/^name:.*$/gm) ?? []).length !== 1)
    throw new Error("Upstream file must have exactly one frontmatter name.");
  return Buffer.from(
    header
      .replace(/^name:[^\r\n]*/m, `name: ${name}`)
      .replace(/^(?:codingAgent|model):[^\r\n]*(?:\r?\n|$)/gm, "") +
      text.slice(header.length),
  );
}

export function verifyIntentSources(root, staged = false) {
  const read = staged
    ? (path) => execFileSync("git", ["show", `:${path}`], { cwd: root })
    : (path) => readFileSync(join(root, path));
  const catalog = JSON.parse(read("scripts/intent-specialists.json"));
  const mapped = Object.values(catalog.specialists).sort();
  if (
    !/^[a-f0-9]{40}$/.test(catalog.revision) ||
    JSON.stringify(mapped) !==
      JSON.stringify(Object.keys(catalog.sha256).sort())
  )
    throw new Error("Intent source inventory and pinned hashes must agree.");
  for (const [name, file] of Object.entries(catalog.specialists)) {
    const directory = `intent-${name}`;
    const source = read(`${directory}/references/${file}`);
    const hash = createHash("sha256").update(source).digest("hex");
    if (hash !== catalog.sha256[file])
      throw new Error(
        `${directory}: original differs from pinned upstream bytes.`,
      );
    if (!read(`${directory}/SKILL.md`).equals(renameSkill(source, directory)))
      throw new Error(
        `${directory}: SKILL.md differs from upstream beyond the permitted frontmatter changes. Reimport; do not rewrite.`,
      );
  }
  return catalog;
}
