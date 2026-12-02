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

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "skill-shelf-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const shelf = join(root, "shelf");
  const manifest = join(root, ".skill-shelf.json");
  const repo = join(root, "repo");
  mkdirSync(join(shelf, "wrangler"), { recursive: true });
  mkdirSync(join(shelf, "animate"), { recursive: true });
  mkdirSync(repo, { recursive: true });
  writeFileSync(
    join(shelf, "wrangler", "SKILL.md"),
    "---\nname: wrangler\ndescription: Run Cloudflare Wrangler commands.\n---\n# Wrangler\n",
  );
  writeFileSync(
    join(shelf, "animate", "SKILL.md"),
    "---\nname: animate\ndescription: Tune web animations and springs.\n---\n# Animate\n",
  );
  writeFileSync(
    manifest,
    JSON.stringify({
      version: 1,
      packs: {
        cloudflare: { description: "Cloudflare tools", skills: ["wrangler"] },
        "frontend-ui": { description: "Animation skills", skills: ["animate"] },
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

test("list and search find shelved skills by pack, name, and description", (t) => {
  const f = fixture(t);
  const listed = f.run("list");
  assert.equal(listed.status, 0, listed.stderr);
  assert.match(listed.stdout, /cloudflare \(1\)/);
  assert.match(listed.stdout, /frontend-ui \(1\)/);

  const found = f.run("search", "cloudflare", "wrangler");
  assert.equal(found.status, 0, found.stderr);
  assert.match(found.stdout, /wrangler \[cloudflare\]/);
  assert.ok(!found.stdout.includes("animate"));
});

test("mount --local and unmount manage repo symlinks and .git/info/exclude while preserving non-shelf entries", (t) => {
  const f = fixture(t);
  const mounted = f.run("mount", "cloudflare", "--repo", f.repo, "--local");
  assert.equal(mounted.status, 0, mounted.stderr);
  const link = join(f.repo, ".agents/skills/wrangler");
  assert.equal(lstatSync(link).isSymbolicLink(), true);
  assert.match(
    readFileSync(join(f.repo, ".git/info/exclude"), "utf8"),
    /\.agents\/skills\/wrangler/,
  );

  const unmounted = f.run("unmount", "cloudflare", "--repo", f.repo);
  assert.equal(unmounted.status, 0, unmounted.stderr);
  assert.equal(existsSync(link), false);
  assert.ok(
    !readFileSync(join(f.repo, ".git/info/exclude"), "utf8").includes(
      ".agents/skills/wrangler",
    ),
  );

  mkdirSync(link, { recursive: true });
  writeFileSync(join(link, "SKILL.md"), "repo-owned\n");
  const conflict = f.run("mount", "cloudflare", "--repo", f.repo);
  assert.notEqual(conflict.status, 0);
  assert.match(conflict.stderr, /preserving non-symlink/);
});
