import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renameSkill, verifyIntentSources } from "./intent-source.mjs";

if (process.argv.length !== 3)
  throw new Error(
    "Usage: node scripts/import-intent-specialists.mjs <upstream-checkout>",
  );
const root = fileURLToPath(new URL("../", import.meta.url));
const upstream = resolve(process.argv[2]);
const git = (...args) => execFileSync("git", args, { cwd: upstream });
const catalogPath = join(root, "scripts/intent-specialists.json");
const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
const inventory = git("ls-tree", "-r", "--name-only", "HEAD")
  .toString()
  .trim()
  .split("\n")
  .sort();
if (
  JSON.stringify(inventory) !==
  JSON.stringify(Object.values(catalog.specialists).sort())
)
  throw new Error(
    "Upstream inventory changed. Map every added/renamed/removed file before importing.",
  );
catalog.revision = git("rev-parse", "HEAD").toString().trim();
catalog.sha256 = {};
for (const [name, file] of Object.entries(catalog.specialists)) {
  const source = git("show", `HEAD:${file}`);
  const directory = join(root, `intent-${name}`);
  mkdirSync(join(directory, "references"), { recursive: true });
  writeFileSync(join(directory, "references", file), source);
  writeFileSync(
    join(directory, "SKILL.md"),
    renameSkill(source, `intent-${name}`),
  );
  const hash = createHash("sha256").update(source).digest("hex");
  catalog.sha256[file] = hash;
  writeFileSync(
    join(directory, "NOTICE.md"),
    `# Source notice\n\nImported verbatim from [Sutter Hill's ${file}](${catalog.upstream}/blob/${catalog.revision}/${file}). The complete original is [references/${file}](references/${file}); SHA-256: \`${hash}\`. In \`SKILL.md\`, frontmatter \`name\` changes to expose \`intent-${name}\` and the upstream \`codingAgent\` and \`model\` fields are removed so the skill inherits the current chat model. All other bytes, including the complete prompt body, are preserved.\n\nThe upstream repository declares no license at this revision. These imported files remain upstream material and are excluded from this repository's default MIT license. This notice grants no additional upstream rights.\n`,
  );
}
writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + "\n");
verifyIntentSources(root);
console.log(
  `Imported all ${inventory.length} upstream files from ${catalog.revision}.`,
);
