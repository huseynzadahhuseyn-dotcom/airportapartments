/**
 * Scan sources for i.postimg.cc URLs, map to local /images/… or /images/listings/*.webp.
 * Prefers existing listing files (avia-01.jpg, cozy-01.jpg, …) over downloading.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const POSTIMG_RE = /https:\/\/i\.postimg\.cc\/[^\s"'`\\)]+/gi;
const IMAGE_JS_GLOB = /images.*\.js$/i;

/** @type {Record<string, { prefixes: string[]; webpPrefix: string }>} */
const MODULE_LISTING = {
  "cozy-studio-images.js": { prefixes: ["avia", "cozy"], webpPrefix: "avia" },
  "layover-studio-images.js": { prefixes: ["express"], webpPrefix: "layover" },
  "horizon-apartment-images.js": { prefixes: ["horizon"], webpPrefix: "horizon" },
  "premium-residence-images.js": { prefixes: ["premium"], webpPrefix: "premium" },
  "bina-residence-images.js": { prefixes: ["premium", "bina"], webpPrefix: "bina" },
  "premium-villa-2-bedroom-images.js": { prefixes: ["haven", "premium"], webpPrefix: "villa" },
  "airport-family-apartment-2-bedroom-images.js": {
    prefixes: ["family"],
    webpPrefix: "family",
  },
  "site-homepage-gallery-images.js": { prefixes: ["avia", "cozy", "premium", "horizon"], webpPrefix: "gallery" },
};

const LOCAL_IMAGE_DIRS = [
  path.join(ROOT, "images"),
  path.join(ROOT, "public", "images"),
  path.join(ROOT, "dist", "images"),
];

function readUtf8(p) {
  return fs.readFileSync(p, "utf8");
}

function writeUtf8(p, content) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content, "utf8");
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function buildLocalFileIndex() {
  /** @type {Map<string, string>} basename -> absolute path */
  const byBase = new Map();
  for (const dir of LOCAL_IMAGE_DIRS) {
    if (!fs.existsSync(dir)) continue;
    walk(dir, byBase);
  }
  return byBase;
}

function walk(dir, byBase) {
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name);
    const st = fs.statSync(abs);
    if (st.isDirectory()) {
      if (name === "remote-cache" || name === "listings") continue;
      walk(abs, byBase);
      continue;
    }
    if (!/\.(jpe?g|png|webp|gif)$/i.test(name)) continue;
    if (!byBase.has(name.toLowerCase())) byBase.set(name.toLowerCase(), abs);
  }
}

function findLocalByPrefix(index, prefixes, oneBasedIndex) {
  const n = pad2(oneBasedIndex);
  for (const prefix of prefixes) {
    for (const ext of ["jpg", "jpeg", "png", "webp"]) {
      const base = `${prefix}-${n}.${ext}`.toLowerCase();
      if (index.has(base)) return index.get(base);
    }
  }
  return null;
}

function ensureCopiedToImagesRoot(absPath) {
  const base = path.basename(absPath);
  const dest = path.join(ROOT, "images", base);
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(absPath, dest);
  }
  return `/images/${base}`;
}

async function downloadUrl(url, dest) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  return dest;
}

async function toWebp(srcPath, destWebp) {
  fs.mkdirSync(path.dirname(destWebp), { recursive: true });
  await sharp(srcPath).webp({ quality: 82 }).toFile(destWebp);
}

function hashSlug(url) {
  return crypto.createHash("sha256").update(url).digest("hex").slice(0, 10);
}

function scanFilesForUrls() {
  const files = [];
  const jsDir = path.join(ROOT, "js");
  for (const name of fs.readdirSync(jsDir)) {
    if (IMAGE_JS_GLOB.test(name)) files.push(path.join(jsDir, name));
  }
  files.push(path.join(ROOT, "index.html"));
  for (const lang of ["en", "az", "ru", "tr"]) {
    const p = path.join(ROOT, "locales", `${lang}.json`);
    if (fs.existsSync(p)) files.push(p);
  }
  return files;
}

function extractUrls(content) {
  const set = new Set();
  let m;
  const re = new RegExp(POSTIMG_RE.source, "gi");
  while ((m = re.exec(content))) set.add(m[0]);
  return [...set];
}

function rewriteContent(content, urlMap) {
  let out = content;
  for (const [oldUrl, newPath] of Object.entries(urlMap)) {
    out = out.split(oldUrl).join(newPath);
  }
  return out;
}

function moduleMetaForFile(filePath) {
  const base = path.basename(filePath);
  return MODULE_LISTING[base] || null;
}

async function resolveUrl(oldUrl, ctx) {
  if (ctx.urlMap[oldUrl]) return ctx.urlMap[oldUrl];

  const { index, counters, meta } = ctx;
  const slot = meta ? (counters[meta.webpPrefix] = (counters[meta.webpPrefix] || 0) + 1) : null;

  if (meta && slot) {
    const localAbs = findLocalByPrefix(index, meta.prefixes, slot);
    if (localAbs) {
      const webPath = ensureCopiedToImagesRoot(localAbs);
      ctx.urlMap[oldUrl] = webPath;
      return webPath;
    }
    const webpName = `listing-${meta.webpPrefix}-${pad2(slot)}.webp`;
    const webpPath = path.join(ROOT, "images", "listings", webpName);
    const webPath = `/images/listings/${webpName}`;
    if (fs.existsSync(webpPath)) {
      ctx.urlMap[oldUrl] = webPath;
      return webPath;
    }
  }

  const cacheDir = path.join(ROOT, "images", "remote-cache");
  const slug = hashSlug(oldUrl);
  const extMatch = oldUrl.match(/\.(jpe?g|png|gif|webp)(\?|$)/i);
  const ext = extMatch ? extMatch[1].toLowerCase().replace("jpeg", "jpg") : "bin";
  const cacheFile = path.join(cacheDir, `${slug}.${ext}`);

  try {
    if (!fs.existsSync(cacheFile)) {
      await downloadUrl(oldUrl, cacheFile);
    }
    const webpPrefix =
      meta?.webpPrefix || (oldUrl.match(/Chat-GPT/i) ? "ai-placeholder" : "remote");
    const webpSlot = slot || (counters._orphan = (counters._orphan || 0) + 1);
    const webpName = `listing-${webpPrefix}-${pad2(webpSlot)}.webp`;
    const webpPath = path.join(ROOT, "images", "listings", webpName);
    if (!fs.existsSync(webpPath)) {
      await toWebp(cacheFile, webpPath);
    }
    const webPath = `/images/listings/${webpName}`;
    ctx.urlMap[oldUrl] = webPath;
    return webPath;
  } catch (err) {
    console.warn("[localize-images] Download failed:", oldUrl, err.message);
    if (meta && slot) {
      for (const prefix of meta.prefixes) {
        for (const ext2 of ["jpg", "png", "webp"]) {
          const guess = `${prefix}-${pad2(slot)}.${ext2}`.toLowerCase();
          if (index.has(guess)) {
            const webPath = ensureCopiedToImagesRoot(index.get(guess));
            ctx.urlMap[oldUrl] = webPath;
            return webPath;
          }
        }
      }
    }
    return null;
  }
}

async function processImageJsFile(filePath, ctx) {
  const base = path.basename(filePath);
  const meta = moduleMetaForFile(filePath);
  if (meta) ctx.counters[meta.webpPrefix] = 0;

  let content = readUtf8(filePath);
  const urls = extractUrls(content);
  for (const url of urls) {
    await resolveUrl(url, { ...ctx, meta });
  }
  const rewritten = rewriteContent(content, ctx.urlMap);
  if (rewritten !== content) {
    writeUtf8(filePath, rewritten);
    console.log("Updated", path.relative(ROOT, filePath));
  }
}

function pickOgImage(urlMap) {
  const vals = Object.values(urlMap);
  const listing = vals.find((v) => /\/images\/listings\/listing-avia-01\.webp$/.test(v));
  if (listing) return listing;
  const avia = vals.find((v) => /\/images\/avia-01\./i.test(v));
  if (avia) return avia;
  const cozy = vals.find((v) => /\/images\/cozy-01\./i.test(v));
  if (cozy) return cozy;
  const any = vals.find((v) => v.startsWith("/images/") && !v.includes("logo"));
  if (any) return any;
  if (fs.existsSync(path.join(ROOT, "images", "avia-01.jpg"))) return "/images/avia-01.jpg";
  if (fs.existsSync(path.join(ROOT, "images", "cozy-01.jpg"))) return "/images/cozy-01.jpg";
  return "/images/logo.svg";
}

function updateLocalesOg(urlMap) {
  const og = pickOgImage(urlMap);
  for (const lang of ["en", "az", "ru", "tr"]) {
    const p = path.join(ROOT, "locales", `${lang}.json`);
    if (!fs.existsSync(p)) continue;
    const json = JSON.parse(readUtf8(p));
    if (json.og_image_default && /^https:\/\/i\.postimg\.cc\//i.test(json.og_image_default)) {
      json.og_image_default = og;
      writeUtf8(p, JSON.stringify(json, null, 2) + "\n");
    }
  }
}

function setLocalImageStrategy() {
  const p = path.join(ROOT, "js", "apartment-image-sources.js");
  let src = readUtf8(p);
  const next = src.replace(/var STRATEGY = "remote";/, 'var STRATEGY = "local";');
  if (next !== src) {
    writeUtf8(p, next);
    console.log("Set SITE_APARTMENT_IMAGE_STRATEGY default to local in apartment-image-sources.js");
  }
}

function listAiGeneratedImagesDoc() {
  const lines = [
    "# AI-generated or placeholder images to replace",
    "",
    "Replace these with real property photos when available.",
    "",
  ];
  const imagesRoot = path.join(ROOT, "images");
  const distRoot = path.join(ROOT, "dist", "images");
  const seen = new Set();

  function flagPath(rel) {
    const norm = rel.replace(/\\/g, "/");
    if (seen.has(norm)) return;
    seen.add(norm);
    lines.push(`- \`images/${norm}\``);
  }

  function scanDir(dir, prefix = "") {
    if (!fs.existsSync(dir)) return;
    for (const name of fs.readdirSync(dir)) {
      const rel = prefix ? `${prefix}/${name}` : name;
      const abs = path.join(dir, name);
      if (fs.statSync(abs).isDirectory()) {
        scanDir(abs, rel);
        continue;
      }
      const lower = name.toLowerCase();
      const uuidLike = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\./i.test(name);
      const ai =
        /chat/i.test(name) ||
        uuidLike ||
        lower === "apartment2.webp" ||
        lower === "1.jpg" ||
        lower === "4.png" ||
        /^[0-9]+\.(png|jpg)$/i.test(name);
      if (ai) flagPath(rel);
    }
  }

  scanDir(imagesRoot);
  scanDir(distRoot);

  writeUtf8(path.join(ROOT, "docs", "AI_GENERATED_IMAGES.md"), lines.join("\n") + "\n");
}

async function main() {
  console.log("localize-images: scanning…");
  const index = buildLocalFileIndex();
  const ctx = { index, urlMap: {}, counters: {} };

  const jsFiles = fs.readdirSync(path.join(ROOT, "js")).filter((n) => IMAGE_JS_GLOB.test(n));
  for (const name of jsFiles) {
    await processImageJsFile(path.join(ROOT, "js", name), ctx);
  }

  const indexHtml = path.join(ROOT, "index.html");
  let html = readUtf8(indexHtml);
  for (const url of extractUrls(html)) {
    await resolveUrl(url, { ...ctx, meta: null });
  }
  const html2 = rewriteContent(html, ctx.urlMap);
  if (html2 !== html) writeUtf8(indexHtml, html2);

  updateLocalesOg(ctx.urlMap);
  writeUtf8(path.join(ROOT, "scripts", "image-url-map.json"), JSON.stringify(ctx.urlMap, null, 2) + "\n");
  setLocalImageStrategy();
  listAiGeneratedImagesDoc();

  console.log("Mapped", Object.keys(ctx.urlMap).length, "URLs →", path.join("scripts", "image-url-map.json"));
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});