import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

// Independent upstream fixture: metadata, unusual spacing and no final newline.
const original =
  '---\nname: "LukeW Interface Designer"\ndescription: "Answer questions"\ncodingAgent: "auggie"\nmodel: "gpt6-astra"\n---\n\nAnswer as LukeW.\n-  Preserve this spacing.\nname: this is body text\nmodel: preserve this body text\ncodingAgent: preserve this too';
const installed =
  '---\nname: intent-ui-designer\ndescription: "Answer questions"\n---\n\nAnswer as LukeW.\n-  Preserve this spacing.\nname: this is body text\nmodel: preserve this body text\ncodingAgent: preserve this too';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "intent-source-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "scripts"));
  mkdirSync(join(root, "intent-ui-designer/references"), { recursive: true });
  for (const file of ["intent-source.mjs", "check-intent-source.mjs"])
    cpSync(
      fileURLToPath(new URL(file, import.meta.url)),
      join(root, "scripts", file),
    );
  writeFileSync(
    join(root, "scripts/intent-specialists.json"),
    JSON.stringify({
      revision: "9f74464c9c2f658bbcb0ad6e8c4e12572e1ece79",
      specialists: { "ui-designer": "lukew-interface-designer.md" },
      sha256: {
        "lukew-interface-designer.md": createHash("sha256")
          .update(original)
          .digest("hex"),
      },
    }),
  );
  writeFileSync(
    join(root, "intent-ui-designer/references/lukew-interface-designer.md"),
    original,
  );
  writeFileSync(join(root, "intent-ui-designer/SKILL.md"), installed);
  return root;
}

function check(root, ...args) {
  return spawnSync(
    process.execPath,
    ["scripts/check-intent-source.mjs", ...args],
    { cwd: root, encoding: "utf8" },
  );
}

test("accepts the name change and codingAgent/model removal with all other bytes intact", (t) => {
  const result = check(fixture(t));
  assert.equal(result.status, 0, result.stderr);
});

test("rejects model or harness selection, rewritten prompts and unrelated metadata changes", (t) => {
  const root = fixture(t);
  for (const changed of [
    installed.replace(
      "Answer as LukeW.",
      "Attribute the source in your own voice.",
    ),
    installed.replace('description: "Answer questions"\n', ""),
    ...[
      'codingAgent: "auggie"',
      'model: "gpt6-astra"',
      'model: "fable"',
      "model: inherit",
      'model: ""',
    ].map((field) =>
      installed.replace(
        'description: "Answer questions"',
        'description: "Answer questions"\n' + field,
      ),
    ),
    installed.replace("-  Preserve", "- Preserve"),
    installed + "\n",
  ]) {
    writeFileSync(join(root, "intent-ui-designer/SKILL.md"), changed);
    const result = check(root);
    assert.notEqual(result.status, 0);
    assert.match(
      result.stderr,
      /differs from upstream beyond the permitted frontmatter changes/,
    );
  }
});

test("rejects changes to the preserved upstream original", (t) => {
  const root = fixture(t);
  writeFileSync(
    join(root, "intent-ui-designer/references/lukew-interface-designer.md"),
    original + "\n",
  );
  const result = check(root);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /original differs from pinned upstream bytes/);
});

test("staged rewrites fail even when the working copy has been repaired", (t) => {
  const root = fixture(t);
  execFileSync("git", ["init", "--quiet"], { cwd: root });
  execFileSync("git", ["add", "."], { cwd: root });
  assert.equal(check(root, "--staged").status, 0);
  writeFileSync(
    join(root, "intent-ui-designer/SKILL.md"),
    installed.replace("Answer as LukeW.", "A rewritten adapter."),
  );
  execFileSync("git", ["add", "intent-ui-designer/SKILL.md"], { cwd: root });
  writeFileSync(join(root, "intent-ui-designer/SKILL.md"), installed);
  assert.equal(check(root).status, 0);
  const result = check(root, "--staged");
  assert.notEqual(result.status, 0);
  assert.match(
    result.stderr,
    /differs from upstream beyond the permitted frontmatter changes/,
  );
});
