// Checks a release tag <theme>@<version> against that theme's manifest.json.
//   node check-tag.mjs dracula@1.0.0
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const tag = process.argv[2] ?? "";
const [, theme, version] = /^([a-z0-9][a-z0-9-]*[a-z0-9])@(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/.exec(tag) ?? [];
const problems = [];
if (!theme) problems.push(`"${tag}" is not a tag like dracula@1.0.0`);
else if (!existsSync(join(theme, "manifest.json"))) problems.push(`There is no ${theme}/manifest.json`);
else {
  const manifest = JSON.parse(readFileSync(join(theme, "manifest.json"), "utf8"));
  if (manifest.id !== theme) problems.push(`${theme}/manifest.json has the id "${manifest.id}"`);
  if (manifest.version !== version) problems.push(`${theme}/manifest.json has the version ${manifest.version}`);
  if (manifest.type !== "theme") problems.push(`${theme}/manifest.json is not a theme`);
  for (const file of [manifest.icon, manifest.banner, ...(manifest.screenshots ?? [])].filter(Boolean)) {
    if (!existsSync(join(theme, file))) problems.push(`${theme}/manifest.json names ${file}, which is not there`);
  }
}
for (const problem of problems) console.error(`::error::${problem}`);
if (problems.length) process.exit(1);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `theme=${theme}\n`);
console.log(`${theme} ${version} is ready to submit.`);
