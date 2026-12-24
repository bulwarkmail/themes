// Lists the data- hooks a theme's skin.css uses that the webmail doesn't promise to keep.
//   node check-hooks.mjs <checkout of bulwarkmail/webmail>
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const webmail = process.argv[2];
if (!webmail) {
  console.error("Usage: node check-hooks.mjs <checkout of bulwarkmail/webmail>");
  process.exit(2);
}
const areas = JSON.parse(readFileSync(join(webmail, "lib/theme-hooks.json"), "utf8"));
// data-tour names an element for the guided tour: the parts Bolt uses have been there since 1.0.
const kept = new Set(["data-tour", ...Object.values(areas).flatMap((area) => Object.keys(area))]);
let missing = 0;
for (const theme of readdirSync(".", { withFileTypes: true })) {
  const file = join(theme.name, "skin.css");
  if (!theme.isDirectory() || !existsSync(file)) continue;
  const used = new Set([...readFileSync(file, "utf8").matchAll(/\[(data-[a-z0-9-]+)/g)].map((match) => match[1]));
  for (const hook of used) {
    if (kept.has(hook)) continue;
    console.error(`${file}: ${hook} is not one of the webmail's hooks for themes`);
    missing++;
  }
}
console.log(missing === 0 ? "Every hook is one the webmail keeps." : `${missing} to look at.`);
process.exit(missing === 0 ? 0 : 1);
