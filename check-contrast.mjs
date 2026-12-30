// Checks WCAG 2.1 contrast and manifest/theme.css parity for themes in this repo.
// Usage: node check-contrast.mjs [theme-id ...]
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";

function parseHex(color) {
  const s = color.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(s);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    return { r, g, b, a };
  }
  const rgba = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i.exec(s);
  if (rgba) {
    return { r: +rgba[1], g: +rgba[2], b: +rgba[3], a: rgba[4] !== undefined ? +rgba[4] : 1 };
  }
  return null;
}

function composite(fg, bg) {
  const a = fg.a;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

function mix(a, b, alpha) {
  return composite({ ...a, a: alpha }, b);
}

function luminance({ r, g, b }) {
  const ch = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrast(c1, c2) {
  const l1 = luminance(c1);
  const l2 = luminance(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function parseCssBlock(css, selector) {
  const out = {};
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`, "g");
  let match;
  while ((match = re.exec(css)) !== null) {
    const body = match[1].replace(/\/\*[\s\S]*?\*\//g, "");
    for (const line of body.split(";")) {
      const m = /^\s*--color-([a-z0-9-]+)\s*:\s*(.+?)\s*$/.exec(line);
      if (m) out[m[1]] = m[2];
    }
  }
  return out;
}

function checkMode(themeId, mode, tokens) {
  const issues = [];
  const get = (name) => {
    const raw = tokens[name];
    if (!raw) return null;
    return parseHex(raw);
  };
  const page = get("background");
  if (!page) {
    issues.push(`missing background token`);
    return issues;
  }
  const solid = (name) => {
    const c = get(name);
    return c ? composite(c, page) : null;
  };
  const requireRatio = (label, fgColor, bgColor, min) => {
    if (!fgColor || !bgColor) {
      issues.push(`${label}: missing token`);
      return;
    }
    const r = contrast(fgColor, bgColor);
    if (r < min) {
      issues.push(`${label}: ${r.toFixed(2)}:1 (need >= ${min}:1)`);
    }
  };

  const fg = solid("foreground");
  const mutedFg = solid("muted-foreground");
  const primary = solid("primary");
  const accent = solid("accent");
  const selection = solid("selection");

  // 1. Body and muted text across every surface + dynamic row states
  const surfaces = [
    ["background", page],
    ["card", solid("card")],
    ["popover", solid("popover")],
    ["secondary", solid("secondary")],
    ["muted", solid("muted")],
    ["sidebar", solid("sidebar")],
    ["accent", accent],
    ["selection", selection],
    ["sidebar-accent", solid("sidebar-accent")],
  ];
  if (accent) surfaces.push(["unread-row (accent/30)", mix(accent, page, 0.3)]);
  if (selection) surfaces.push(["ticked-row (selection/60)", mix(selection, page, 0.6)]);

  for (const [name, bg] of surfaces) {
    if (!bg) continue;
    requireRatio(`foreground on ${name}`, fg, bg, 4.5);
    requireRatio(`muted-foreground on ${name}`, mutedFg, bg, 4.5);
  }

  // 2. Paired surface foregrounds
  for (const pair of [
    ["card-foreground", "card"],
    ["popover-foreground", "popover"],
    ["secondary-foreground", "secondary"],
    ["sidebar-foreground", "sidebar"],
    ["sidebar-accent-foreground", "sidebar-accent"],
    ["accent-foreground", "accent"],
    ["selection-foreground", "selection"],
    ["note-foreground", "note"],
  ]) {
    if (tokens[pair[0]] && tokens[pair[1]]) {
      requireRatio(`${pair[0]} on ${pair[1]}`, solid(pair[0]), solid(pair[1]), 4.5);
    }
  }

  // 3. Filled controls & status badges
  for (const role of ["primary", "destructive", "success", "warning", "info"]) {
    requireRatio(`${role}-foreground on ${role}`, solid(`${role}-foreground`), solid(role), 4.5);
  }

  // 4. Primary, links and status colours as text on backgrounds
  if (primary) {
    requireRatio(`primary text on background`, primary, page, 4.5);
    requireRatio(`primary text on bg-primary/10`, primary, mix(primary, page, 0.1), 4.5);
    if (solid("card")) requireRatio(`primary text on card`, primary, solid("card"), 4.5);
    if (solid("popover")) requireRatio(`primary text on popover`, primary, solid("popover"), 4.5);
  }
  for (const role of ["destructive", "success", "warning", "info"]) {
    const c = solid(role);
    if (c) requireRatio(`${role} text on background`, c, page, 4.5);
  }

  // 5. Non-text UI controls: field borders, focus rings, unread dots (>= 3:1)
  const input = solid("input");
  const ring = solid("ring");
  const unread = solid("unread");
  for (const g of ["background", "card", "popover"]) {
    const bg = solid(g);
    if (!bg) continue;
    requireRatio(`input border on ${g}`, input, bg, 3.0);
    requireRatio(`ring on ${g}`, ring, bg, 3.0);
  }
  if (solid("sidebar")) requireRatio(`ring on sidebar`, ring, solid("sidebar"), 3.0);
  if (unread) {
    requireRatio(`unread indicator on background`, unread, page, 3.0);
    if (accent) requireRatio(`unread indicator on accent/30`, unread, mix(accent, page, 0.3), 3.0);
    if (selection) requireRatio(`unread indicator on selection`, unread, selection, 3.0);
  }

  return issues;
}

const args = process.argv.slice(2);
const dirs = args.length
  ? args
  : readdirSync(".", { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== "theme-template" && existsSync(join(d.name, "manifest.json")))
      .map((d) => d.name)
      .sort();

let totalFailures = 0;

for (const dir of dirs) {
  const manifestPath = join(dir, "manifest.json");
  const cssPath = join(dir, "theme.css");
  const issues = [];
  if (!existsSync(manifestPath)) {
    console.log(`FAIL  ${dir} (1)\n  - manifest.json: missing`);
    totalFailures += 1;
    continue;
  }
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch (err) {
    console.log(`FAIL  ${dir} (1)\n  - manifest.json: invalid JSON (${err.message})`);
    totalFailures += 1;
    continue;
  }
  const css = existsSync(cssPath) ? readFileSync(cssPath, "utf8") : "";
  const cssLight = parseCssBlock(css, ":root");
  const cssDark = parseCssBlock(css, ".dark");

  const themeRoot = resolve(dir);
  const checkInside = (label, rel) => {
    if (typeof rel !== "string" || !rel) {
      issues.push(`${label} must be a non-empty path`);
      return null;
    }
    const p = resolve(themeRoot, rel);
    const r = relative(themeRoot, p);
    if (r === "" || r.startsWith("..") || isAbsolute(r)) {
      issues.push(`${label} leaves theme folder: ${rel}`);
      return null;
    }
    return p;
  };

  if (manifest.id !== dir) issues.push(`manifest.json: id "${manifest.id}" does not match folder "${dir}"`);
  if (manifest.type !== "theme") issues.push(`manifest.json: type must be "theme"`);
  if (!manifest.license) issues.push("manifest.json: missing license");
  if (!manifest.minAppVersion) issues.push("manifest.json: missing minAppVersion");
  if ((manifest.apiVersion !== 2 || !manifest.tokens) && !existsSync(cssPath)) {
    issues.push("theme.css: missing");
  }

  for (const [field, limitBytes] of [
    ["icon", 256 * 1024],
    ["banner", 512 * 1024],
    ["preview", 512 * 1024],
  ]) {
    if (manifest[field] !== undefined && manifest[field] !== null && manifest[field] !== "") {
      const p = checkInside(field, manifest[field]);
      if (p) {
        if (!existsSync(p)) {
          issues.push(`${field} missing: ${manifest[field]}`);
        } else {
          const size = statSync(p).size;
          if (size > limitBytes) {
            issues.push(`${field} exceeds ${Math.round(limitBytes / 1024)} KB: ${manifest[field]} (${Math.round(size / 1024)} KB)`);
          }
        }
      }
    }
  }

  if (manifest.screenshots !== undefined) {
    if (!Array.isArray(manifest.screenshots)) {
      issues.push("manifest.json: screenshots must be an array");
    } else {
      let totalBytes = 0;
      for (const rel of manifest.screenshots) {
        const p = checkInside("screenshot", rel);
        if (!p) continue;
        if (!existsSync(p)) {
          issues.push(`screenshot missing: ${rel}`);
        } else {
          const size = statSync(p).size;
          totalBytes += size;
          if (size > 512 * 1024) issues.push(`screenshot exceeds 512 KB: ${rel} (${Math.round(size / 1024)} KB)`);
        }
      }
      if (totalBytes > 2 * 1024 * 1024) issues.push(`screenshots total exceeds 2 MB (${Math.round(totalBytes / 1024)} KB)`);
    }
  }

  for (const mode of manifest.variants ?? []) {
    const modeTokens = manifest.tokens?.[mode];
    const commonTokens = manifest.tokens?.common;
    const manifestTokens = modeTokens || commonTokens ? { ...(commonTokens ?? {}), ...(modeTokens ?? {}) } : undefined;
    const cssTokens = mode === "light" ? cssLight : cssDark;
    const tokens = manifestTokens ?? cssTokens;

    if (manifestTokens) {
      for (const [k, v] of Object.entries(manifestTokens)) {
        if (k.startsWith("--") || k.startsWith("font-") || k.startsWith("radius-") || k.startsWith("density-")) continue;
        const cssKey = k.startsWith("color-") ? k.slice(6) : k;
        if (cssTokens[cssKey]?.toLowerCase() !== v.toLowerCase()) {
          issues.push(`${mode}: token "${cssKey}" differs between manifest.json (${v}) and theme.css (${cssTokens[cssKey] ?? "missing"})`);
        }
      }
    }

    for (const msg of checkMode(dir, mode, tokens)) {
      issues.push(`${mode}: ${msg}`);
    }
  }

  if (issues.length === 0) {
    console.log(`PASS  ${dir}`);
  } else {
    console.log(`FAIL  ${dir} (${issues.length})`);
    for (const issue of issues) console.log(`  - ${issue}`);
    totalFailures += issues.length;
  }
}

process.exit(totalFailures === 0 ? 0 : 1);
