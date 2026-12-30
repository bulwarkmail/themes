// Checks a release tag <theme>@<version> against that theme's manifest.json.
//   node check-tag.mjs dracula@1.0.0
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";

const tag = process.argv[2] ?? "";
const [, theme, version] = /^([a-z0-9][a-z0-9-]*[a-z0-9])@(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/.exec(tag) ?? [];
const problems = [];
if (!theme) problems.push(`"${tag}" is not a tag like dracula@1.0.0`);
else if (theme === "theme-template") problems.push(`"${theme}" is the template folder and cannot be published`);
else if (!existsSync(join(theme, "manifest.json"))) problems.push(`There is no ${theme}/manifest.json`);
else {
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(join(theme, "manifest.json"), "utf8"));
  } catch (err) {
    problems.push(`${theme}/manifest.json is not valid JSON (${err.message})`);
  }
  if (manifest && typeof manifest === "object" && !Array.isArray(manifest)) {
    if (manifest.id !== theme) problems.push(`${theme}/manifest.json has the id "${manifest.id}"`);
    if (manifest.version !== version) problems.push(`${theme}/manifest.json has the version ${manifest.version}`);
    if (manifest.type !== "theme") problems.push(`${theme}/manifest.json is not a theme`);
    if ((manifest.apiVersion !== 2 || !manifest.tokens) && !existsSync(join(theme, "theme.css"))) {
      problems.push(`${theme}/theme.css is missing`);
    }
    const assets = [manifest.icon, manifest.banner, manifest.preview];
    if (manifest.screenshots !== undefined) {
      if (!Array.isArray(manifest.screenshots)) {
        problems.push(`${theme}/manifest.json screenshots must be an array`);
      } else {
        assets.push(...manifest.screenshots);
      }
    }
    const root = resolve(theme);
    for (const file of assets.filter((v) => v !== undefined && v !== null && v !== "")) {
      if (typeof file !== "string") {
        problems.push(`${theme}/manifest.json has a non-string asset path`);
        continue;
      }
      const resolved = resolve(root, file);
      const rel = relative(root, resolved);
      if (rel === "" || rel.startsWith("..") || isAbsolute(rel)) {
        problems.push(`${theme}/manifest.json names ${file}, which leaves the theme folder`);
      } else if (!existsSync(resolved)) {
        problems.push(`${theme}/manifest.json names ${file}, which is not there`);
      }
    }
  } else if (manifest !== undefined) {
    problems.push(`${theme}/manifest.json must be a JSON object`);
  }
}
for (const problem of problems) console.error(`::error::${problem}`);
if (problems.length) process.exit(1);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `theme=${theme}\n`);
console.log(`${theme} ${version} is ready to submit.`);
