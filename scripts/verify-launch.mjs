import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BANNED_TERMS = [
  "Bhiwandi",
  "Thane",
  "02522",
  "suriyanprints.in",
  "NOVA",
  "NORTHSTAR",
  "Nashik",
  "VistaPrint",
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".git", "dist", "images"].includes(entry.name)) continue;
      walk(full, out);
    } else if (/\.(ts|tsx|js|jsx|html|css|xml|txt|webmanifest)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function readBrandPalette() {
  const css = fs.readFileSync(path.join(ROOT, "src/index.css"), "utf8");
  const get = (token) => css.match(new RegExp(`${token}:\\s*([^;]+);`))?.[1]?.trim() ?? "N/A";
  return {
    primary: get("--brand-primary"),
    primaryDark: get("--brand-primary-dark"),
    secondary: get("--brand-secondary"),
    accent: get("--brand-accent"),
    tint: get("--brand-tint"),
  };
}

function parseCatalog() {
  const catalogSrc = fs.readFileSync(path.join(ROOT, "src/data/catalog.ts"), "utf8");
  const imagesSrc = fs.readFileSync(path.join(ROOT, "src/data/productImages.ts"), "utf8");

  const priced = [];
  const priceRe =
    /slug:\s*"([^"]+)",\s*name:\s*"([^"]+)"[^}]*price:\s*\{\s*quantity:\s*(\d+),\s*amount:\s*(\d+),\s*marketPrice:\s*(\d+)\s*\}/g;
  let match;
  while ((match = priceRe.exec(catalogSrc))) {
    priced.push({
      slug: match[1],
      name: match[2],
      quantity: Number(match[3]),
      amount: Number(match[4]),
      marketPrice: Number(match[5]),
    });
  }

  const imageMap = new Map();
  const imgRe = /"?([a-z0-9-]+)"?:\s*source\(([^,]+),\s*"([^"]+)"/gi;
  while ((match = imgRe.exec(imagesSrc))) {
    const raw = match[2].trim();
    const url = raw.startsWith('"') ? raw.slice(1, -1) : `asset:${raw}`;
    imageMap.set(match[1], url);
  }

  return { priced, imageMap };
}

async function checkExternalUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: controller.signal });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(url, { method: "GET", redirect: "follow", signal: controller.signal });
    }
    return { ok: res.ok, status: res.status };
  } catch (error) {
    return { ok: false, status: error?.name === "AbortError" ? "TIMEOUT" : String(error?.cause?.code || error?.message || error) };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const palette = readBrandPalette();
  const { priced, imageMap } = parseCatalog();

  console.log("=== Suriyan Prints Pre-Launch Verification ===");
  console.log("Logo Palette:", palette);
  console.log(`Priced Products Found: ${priced.length}/52`);

  const catalogIssues = [];
  for (const item of priced) {
    if (!(item.amount > 0) || !(item.marketPrice > item.amount)) {
      catalogIssues.push(`Invalid pricing on ${item.slug}: ₹${item.amount} / MRP ₹${item.marketPrice}`);
    }
    const img = imageMap.get(item.slug);
    if (!img) {
      catalogIssues.push(`Missing image mapping for ${item.slug}`);
    } else if (img.startsWith("/images/")) {
      const fullPath = path.join(ROOT, "public", img);
      if (!fs.existsSync(fullPath)) catalogIssues.push(`Missing local file ${fullPath} for ${item.slug}`);
    }
  }

  // Banned terms scan across customer-facing files
  const files = [
    ...walk(path.join(ROOT, "src")),
    path.join(ROOT, "index.html"),
    ...fs
      .readdirSync(path.join(ROOT, "public"))
      .filter((f) => /\.(xml|txt|webmanifest)$/i.test(f))
      .map((f) => path.join(ROOT, "public", f)),
  ];
  const bannedHits = [];
  const bannedRe = new RegExp(`\\b(${BANNED_TERMS.map((t) => t.replace(".", "\\.")).join("|")})\\b`, "gi");
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    const matches = [...content.matchAll(bannedRe)];
    if (matches.length) {
      bannedHits.push(`${path.relative(ROOT, file)}: ${[...new Set(matches.map((m) => m[0]))].join(", ")}`);
    }
  }

  // Check all external URLs in productImages.ts
  const externalEntries = [...imageMap.entries()].filter(([, url]) => url.startsWith("https://"));
  const uniqueExternal = [...new Set(externalEntries.map(([, url]) => url))];
  const urlResults = await Promise.all(
    uniqueExternal.map(async (url) => ({ url, ...(await checkExternalUrl(url)) })),
  );
  const passedUrls = urlResults.filter((r) => r.ok);
  const failedUrls = urlResults.filter((r) => !r.ok);

  // Check reduced-motion guard
  const css = fs.readFileSync(path.join(ROOT, "src/index.css"), "utf8");
  const hasReducedMotion = css.includes("prefers-reduced-motion: reduce");

  console.log("\nCatalog Issues:", catalogIssues.length);
  catalogIssues.forEach((line) => console.log("  -", line));

  console.log("Banned Template Hits:", bannedHits.length);
  bannedHits.forEach((line) => console.log("  -", line));

  console.log(`External Image URLs Checked: ${passedUrls.length}/${uniqueExternal.length} passed`);
  failedUrls.forEach((r) => console.log(`  FAIL [${r.status}] ${r.url}`));

  console.log("prefers-reduced-motion Guard:", hasReducedMotion ? "PASS" : "FAIL");

  const hasHardFailure =
    priced.length !== 52 || catalogIssues.length > 0 || bannedHits.length > 0 || !hasReducedMotion;
  if (failedUrls.length > 0) {
    process.exitCode = 2;
  }
  if (hasHardFailure) {
    process.exitCode = 1;
  }
}

main();
