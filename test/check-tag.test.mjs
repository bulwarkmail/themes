import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const REPO = resolve(import.meta.dirname, "..");
const CHECK_TAG = join(REPO, "check-tag.mjs");

function runTag(cwd, tag) {
  return spawnSync(process.execPath, [CHECK_TAG, tag], { cwd, encoding: "utf8" });
}

describe("check-tag.mjs", () => {
  it("accepts a real theme tag and rejects theme-template", () => {
    const dracula = JSON.parse(readFileSync(join(REPO, "dracula", "manifest.json"), "utf8"));
    const ok = runTag(REPO, `dracula@${dracula.version}`);
    assert.equal(ok.status, 0, ok.stderr);
    assert.match(ok.stdout, new RegExp(`dracula ${dracula.version.replaceAll(".", "\\.")} is ready to submit`));

    const tmpl = runTag(REPO, "theme-template@1.0.0");
    assert.equal(tmpl.status, 1);
    assert.match(tmpl.stderr, /::error::.*template folder/);
  });

  it("reports ::error:: on broken JSON, missing theme.css, path traversal, and missing preview", () => {
    const dir = mkdtempSync(join(tmpdir(), "themes-tag-"));
    try {
      // Broken JSON
      mkdirSync(join(dir, "broken-json"));
      writeFileSync(join(dir, "broken-json", "manifest.json"), "{not-json");
      const broken = runTag(dir, "broken-json@1.0.0");
      assert.equal(broken.status, 1);
      assert.match(broken.stderr, /::error::.*not valid JSON/);

      // Sibling file to test path traversal
      mkdirSync(join(dir, "sibling"));
      writeFileSync(join(dir, "sibling", "icon.png"), "x");

      // Missing theme.css + traversal icon + missing preview + non-array screenshots
      mkdirSync(join(dir, "bad-theme"));
      writeFileSync(
        join(dir, "bad-theme", "manifest.json"),
        JSON.stringify({
          id: "bad-theme",
          version: "1.0.0",
          type: "theme",
          icon: "../sibling/icon.png",
          preview: "missing-preview.png",
          screenshots: "not-an-array",
        }),
      );
      const bad = runTag(dir, "bad-theme@1.0.0");
      assert.equal(bad.status, 1);
      assert.match(bad.stderr, /::error::.*theme\.css is missing/);
      assert.match(bad.stderr, /::error::.*leaves the theme folder/);
      assert.match(bad.stderr, /::error::.*missing-preview\.png/);
      assert.match(bad.stderr, /::error::.*screenshots must be an array/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
