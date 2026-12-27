// Makes the resized WebP (and, for the hero, AVIF) copies that lib/image-loader.ts serves, and the
// manifest it reads. Runs before `npm run dev` and `npm run build`.
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import {
  mkdir,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import imageWidths from "../lib/image-widths.json" with { type: "json" };

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "public/assets");
const output = path.join(assets, "optimized");
const manifestFile = path.join(root, "lib/image-manifest.json");

const widths = [...imageWidths.imageSizes, ...imageWidths.deviceSizes].sort(
  (a, b) => a - b,
);
const webp = { quality: 75, effort: 5 };
// The hero photos load first and sit under a dark overlay, so they also get much
// smaller AVIF copies. components/site/hero.tsx falls back to the WebP ones.
const avif = { quality: 45, effort: 5 };
const wantsAvif = /^hero\//;
// A copy must be at least this much smaller than the original to be worth it.
const worthwhile = 0.9;
// Part of each file name, so changing a setting replaces every copy.
const settings = JSON.stringify({ widths, webp, worthwhile });
// Source scans and originals that no page shows.
const unused = /^(brochure\/(profile-page|client)-|hero-|felix-social-preview)/;

async function optimize(file, previous, format = "webp") {
  const source = await readFile(path.join(assets, file));
  const hash = createHash("sha256")
    .update(format === "avif" ? JSON.stringify({ widths, avif }) : settings)
    .update(source)
    .digest("hex")
    .slice(0, 8);
  const name = file.replace(/\.\w+$/, "");
  const copy = (width) =>
    path.join(output, `${name}.${hash}-${width}.${format}`);

  if (
    previous?.[0] === hash &&
    previous.slice(1).every((width) => width === 0 || existsSync(copy(width)))
  ) {
    return previous;
  }

  const { autoOrient, pages = 1 } = await sharp(source).metadata();
  if (pages > 1) return null;

  const native = autoOrient.width;
  const available = [];
  // Never enlarge: the widest copy is the original's own width.
  for (const width of [...widths.filter((w) => w < native), native]) {
    const data = await sharp(source)
      .autoOrient()
      .resize({ width })
      .toFormat(format, format === "avif" ? avif : webp)
      .toBuffer();
    if (data.length > source.length * worthwhile) break;
    await mkdir(path.dirname(copy(width)), { recursive: true });
    await writeFile(copy(width), data);
    available.push(width);
  }
  if (available.length === 0) return null;
  if (available.at(-1) !== native) available.push(0);
  return [hash, ...available];
}

async function readManifest() {
  try {
    return JSON.parse(await readFile(manifestFile, "utf8"));
  } catch {
    return {};
  }
}

const previous = await readManifest();
const files = (await readdir(assets, { recursive: true }))
  .map((file) => file.split(path.sep).join("/"))
  .filter(
    (file) =>
      /\.(webp|png|jpe?g)$/i.test(file) &&
      !file.startsWith("optimized/") &&
      !unused.test(file),
  )
  .sort();

const results = new Map();
const queue = [...files];
await Promise.all(
  Array.from({ length: Math.min(availableParallelism(), 8) }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      const src = `/assets/${file}`;
      results.set(src, await optimize(file, previous[src]));
      if (!wantsAvif.test(file)) continue;
      const avifSrc = src.replace(/\.\w+$/, ".avif");
      results.set(avifSrc, await optimize(file, previous[avifSrc], "avif"));
    }
  }),
);

const manifest = {};
const keep = new Set();
for (const src of [...results.keys()].sort()) {
  const file = src.replace("/assets/", "");
  const format = file.endsWith(".avif") ? "avif" : "webp";
  const entry = results.get(src);
  if (!entry) continue;
  manifest[src] = entry;
  const [hash, ...available] = entry;
  for (const width of available)
    if (width)
      keep.add(`${file.replace(/\.\w+$/, "")}.${hash}-${width}.${format}`);
}

// Written whole, then swapped in, so a running dev server never reads half of it.
await writeFile(`${manifestFile}.tmp`, `${JSON.stringify(manifest)}\n`);
await rename(`${manifestFile}.tmp`, manifestFile);

if (existsSync(output)) {
  for (const entry of await readdir(output, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile()) continue;
    const file = path.join(entry.parentPath, entry.name);
    const relative = path.relative(output, file).split(path.sep).join("/");
    if (!keep.has(relative)) await rm(file);
  }
}

console.log(`Images: ${keep.size} resized copies from ${files.length} files.`);
