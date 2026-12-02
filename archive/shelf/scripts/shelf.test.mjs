import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "shelf.mjs");

function fixture(t, { cloudflareCount = 1, extraCount = 0 } = {}) {
  const root = mkdtempSync(join(tmpdir(), "shelf-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const shelf = join(root, "shelf");
  const manifest = join(root, ".skill-shelf.json");
  const repo = join(root, "repo");
  mkdirSync(repo, { recursive: true });

  const cfSkills = [];
  for (let i = 1; i <= cloudflareCount; i++) {
    const name =
      i === cloudflareCount
        ? "wrangler"
        : `cf-skill-${String(i).padStart(2, "0")}`;
    cfSkills.push(name);
    mkdirSync(join(shelf, name), { recursive: true });
    writeFileSync(
      join(shelf, name, "SKILL.md"),
      `---\nname: ${name}\ndescription: Cloudflare tool ${name}.\n---\n# ${name}\n`,
    );
  }

  const extraSkills = ["animate"];
  mkdirSync(join(shelf, "animate"), { recursive: true });
  writeFileSync(
    join(shelf, "animate", "SKILL.md"),
    "---\nname: animate\ndescription: Tune web animations and springs.\n---\n# Animate\n",
  );
  for (let i = 1; i <= extraCount; i++) {
    const name = `ui-shared-${String(i).padStart(2, "0")}`;
    extraSkills.push(name);
    mkdirSync(join(shelf, name), { recursive: true });
    writeFileSync(
      join(shelf, name, "SKILL.md"),
      `---\nname: ${name}\ndescription: Shared design token helper.\n---\n# ${name}\n`,
    );
  }

  writeFileSync(
    manifest,
    JSON.stringify({
      version: 1,
      packs: {
        cloudflare: { description: "Cloudflare tools", skills: cfSkills },
        "frontend-ui": { description: "Animation skills", skills: extraSkills },
      },
    }),
  );
  spawnSync("git", ["init", "--quiet"], { cwd: repo });
  const run = (...args) =>
    spawnSync(process.execPath, [script, ...args], {
      env: { ...process.env, SHELF_DIR: shelf, SHELF_MANIFEST: manifest },
      encoding: "utf8",
    });
  return { root, shelf, manifest, repo, run };
}

test("list and search find shelved skills without truncating pack queries, and report caps on broad queries", (t) => {
  const f = fixture(t, { cloudflareCount: 24, extraCount: 30 });
  const listed = f.run("list");
  assert.equal(listed.status, 0, listed.stderr);
  assert.match(listed.stdout, /cloudflare \(24\)/);
  assert.match(listed.stdout, /frontend-ui \(31\)/);

  const cfPack = f.run("search", "cloudflare");
  assert.equal(cfPack.status, 0, cfPack.stderr);
  assert.match(cfPack.stdout, /- wrangler \[cloudflare\]/);
  assert.equal((cfPack.stdout.match(/^- /gm) ?? []).length, 24);
  assert.ok(!cfPack.stdout.includes("more match"));

  const broad = f.run("search", "design");
  assert.equal(broad.status, 0, broad.stderr);
  assert.equal((broad.stdout.match(/^- /gm) ?? []).length, 25);
  assert.match(broad.stdout, /\.\.\. and 5 more match\(es\)/);

  const broadAll = f.run("search", "design", "--all");
  assert.equal(broadAll.status, 0, broadAll.stderr);
  assert.equal((broadAll.stdout.match(/^- /gm) ?? []).length, 30);
  assert.ok(!broadAll.stdout.includes("more match"));
});

test("mount --local, status, and unmount manage both .agents/skills and .claude/skills cleanly", (t) => {
  const f = fixture(t);
  const emptyStatus = f.run("status", "--repo", f.repo);
  assert.equal(emptyStatus.status, 0, emptyStatus.stderr);
  assert.match(emptyStatus.stdout, /No shelf skills mounted/);

  const mounted = f.run("mount", "cloudflare", "--repo", f.repo, "--local");
  assert.equal(mounted.status, 0, mounted.stderr);
  const agentsLink = join(f.repo, ".agents/skills/wrangler");
  const claudeLink = join(f.repo, ".claude/skills/wrangler");
  assert.equal(lstatSync(agentsLink).isSymbolicLink(), true);
  assert.equal(lstatSync(claudeLink).isSymbolicLink(), true);

  const exclude = readFileSync(join(f.repo, ".git/info/exclude"), "utf8");
  assert.match(exclude, /\.agents\/skills\/wrangler/);
  assert.match(exclude, /\.claude\/skills\/wrangler/);

  const activeStatus = f.run("status", "--repo", f.repo);
  assert.equal(activeStatus.status, 0, activeStatus.stderr);
  assert.match(
    activeStatus.stdout,
    /cloudflare: wrangler \(\.agents\/skills, \.claude\/skills\)/,
  );

  const unmounted = f.run("unmount", "cloudflare", "--repo", f.repo);
  assert.equal(unmounted.status, 0, unmounted.stderr);
  assert.equal(existsSync(agentsLink), false);
  assert.equal(existsSync(claudeLink), false);
  const excludeAfter = readFileSync(join(f.repo, ".git/info/exclude"), "utf8");
  assert.ok(!excludeAfter.includes(".agents/skills/wrangler"));
  assert.ok(!excludeAfter.includes(".claude/skills/wrangler"));

  mkdirSync(claudeLink, { recursive: true });
  writeFileSync(join(claudeLink, "SKILL.md"), "repo-owned\n");
  const conflict = f.run("mount", "cloudflare", "--repo", f.repo);
  assert.notEqual(conflict.status, 0);
  assert.match(conflict.stderr, /preserving non-symlink/);
  assert.equal(existsSync(agentsLink), false);
});
