import { fileURLToPath } from "node:url";
import { verifyIntentSources } from "./intent-source.mjs";

const args = process.argv.slice(2);
if (args.length > 1 || args.some((arg) => arg !== "--staged"))
  throw new Error("Usage: node scripts/check-intent-source.mjs [--staged]");
const catalog = verifyIntentSources(
  fileURLToPath(new URL("../", import.meta.url)),
  args.includes("--staged"),
);
console.log(
  `ok: ${Object.keys(catalog.specialists).length} Intent skills preserve upstream ${catalog.revision} verbatim (frontmatter name; codingAgent/model removed; current model inherited)`,
);
