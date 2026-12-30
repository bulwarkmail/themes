import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const REPO = resolve(import.meta.dirname, "..");
const CHECK_CONTRAST = join(REPO, "check-contrast.mjs");

function runContrast(cwd, ...args) {
  return spawnSync(process.execPath, [CHECK_CONTRAST, ...args], { cwd, encoding: "utf8" });
}

describe("check-contrast.mjs", () => {
  it("passes real themes and handles invalid manifests without aborting remaining themes", () => {
    const ok = runContrast(REPO, "dracula", "nord");
    assert.equal(ok.status, 0, ok.stdout + ok.stderr);
    assert.match(ok.stdout, /PASS\s+dracula/);
    assert.match(ok.stdout, /PASS\s+nord/);

    const dir = mkdtempSync(join(tmpdir(), "themes-contrast-"));
    try {
      mkdirSync(join(dir, "broken"));
      writeFileSync(join(dir, "broken", "manifest.json"), "{bad");

      mkdirSync(join(dir, "sibling"));
      writeFileSync(join(dir, "sibling", "banner.webp"), Buffer.alloc(600 * 1024));

      mkdirSync(join(dir, "bad-assets"));
      writeFileSync(join(dir, "bad-assets", "big-icon.png"), Buffer.alloc(300 * 1024));
      writeFileSync(
        join(dir, "bad-assets", "manifest.json"),
        JSON.stringify({
          id: "wrong-id",
          type: "plugin",
          license: "AGPL-3.0",
          minAppVersion: "1.0.0",
          icon: "big-icon.png",
          banner: "../sibling/banner.webp",
          screenshots: ["../sibling/banner.webp"],
          variants: [],
        }),
      );

      const res = runContrast(dir, "broken", "bad-assets");
      assert.equal(res.status, 1);
      assert.match(res.stdout, /FAIL\s+broken/);
      assert.match(res.stdout, /invalid JSON/);
      assert.match(res.stdout, /FAIL\s+bad-assets/);
      assert.match(res.stdout, /does not match folder/);
      assert.match(res.stdout, /type must be "theme"/);
      assert.match(res.stdout, /theme\.css: missing/);
      assert.match(res.stdout, /icon exceeds 256 KB/);
      assert.match(res.stdout, /banner leaves theme folder/);
      assert.match(res.stdout, /screenshot leaves theme folder/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
