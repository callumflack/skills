import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { verifyIntentSources } from "./intent-source.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const catalog = verifyIntentSources(root);
const pluginName = "intent";
const marketplaceName = "callum-intent";
const description =
  "Verbatim Sutter Hill Intent specialists, packaged as skills.";
const plugin = {
  name: pluginName,
  version: catalog.version,
  description,
  author: { name: "Callum Flack" },
};
const args = process.argv.slice(2);

if (args.length !== 1)
  throw new Error(
    "Usage: node scripts/build-intent-plugin.mjs <new-output-directory>",
  );
const output = resolve(args[0]);
if (existsSync(output))
  throw new Error(
    `Output already exists: ${output}. Use a new path for each release.`,
  );

const portableSkills = Object.keys(catalog.specialists).map((name) => {
  const portable = `intent-${name}`;
  const directory = join(root, portable);
  const body = readFileSync(join(directory, "SKILL.md"), "utf8");
  const declaration = `---\nname: ${portable}\n`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || !body.startsWith(declaration)) {
    throw new Error(`Invalid skill name or frontmatter: ${portable}`);
  }
  return {
    name,
    directory,
    body: body.replace(declaration, `---\nname: ${name}\n`),
  };
});

mkdirSync(dirname(output), { recursive: true });
const stage = mkdtempSync(join(dirname(output), `.${basename(output)}-`));

function writeJson(base, path, data) {
  const file = join(base, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
}

try {
  const bundle = join(stage, "intent");
  for (const skill of portableSkills) {
    const destination = join(bundle, "skills", skill.name);
    cpSync(skill.directory, destination, {
      recursive: true,
      errorOnExist: true,
      force: false,
    });
    writeFileSync(join(destination, "SKILL.md"), skill.body);
  }

  writeJson(bundle, "plugin.json", {
    $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
    ...plugin,
  });
  writeJson(bundle, ".codex-plugin/plugin.json", {
    ...plugin,
    skills: "./skills/",
  });
  writeJson(bundle, ".claude-plugin/plugin.json", plugin);
  cpSync(join(root, "LICENSE"), join(bundle, "LICENSE"));
  writeFileSync(
    join(bundle, "README.md"),
    "# Intent specialist skills\n\nThese six Sutter Hill specialists preserve the upstream prompts verbatim. Only each skill's frontmatter name changes for plugin discovery. The original tools, model metadata, voice, workflows and formatting remain intact. Each skill includes its exact upstream file and a source notice; the imported text is excluded from the repository's MIT license. See the [source and setup guide](https://github.com/callumflack/skills/blob/main/scripts/README.md#intent-plugin).\n",
  );

  writeJson(stage, ".agents/plugins/marketplace.json", {
    name: marketplaceName,
    plugins: [
      { name: pluginName, source: { source: "local", path: "./intent" } },
    ],
  });
  writeJson(stage, ".claude-plugin/marketplace.json", {
    name: marketplaceName,
    description,
    owner: { name: "Callum Flack" },
    plugins: [{ name: pluginName, source: "./intent" }],
  });

  renameSync(stage, output);
  console.log(
    `Built ${marketplaceName}/${pluginName} ${catalog.version} from ${catalog.revision}`,
  );
} finally {
  rmSync(stage, { recursive: true, force: true });
}
