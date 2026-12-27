// Combines the home page logos into one transparent SVG per strip, so each strip
// is a single request. Run `npm run logos` after changing a logo, its entry in
// lib/company-logos.json, or the order in lib/logo-strips.json, and commit the
// result. Vector logos stay vector; the rest are embedded as WebP.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import sharp from "sharp";
import logos from "../lib/company-logos.json" with { type: "json" };
import strips from "../lib/logo-strips.json" with { type: "json" };

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public/assets/logo-strips");
const { width, height, gap } = strips;
// Photos are stored at up to this many times their drawn size.
const density = 2;
// A vector logo that compresses to more than this is embedded as WebP instead.
const vectorLimit = 16 * 1024;
// Pixels to trim from logos whose file includes a drawn frame.
const frames = { "client-30": 3 };

const round = (value) => Math.round(value * 100) / 100;

/** Clears the white around a logo. White inside the artwork is kept. */
function clearBackground(data, columns, rows) {
  const total = columns * rows;
  const darkest = (pixel) =>
    Math.min(data[pixel * 4], data[pixel * 4 + 1], data[pixel * 4 + 2]);
  const outside = new Uint8Array(total);
  const queue = [];
  const visit = (pixel) => {
    if (outside[pixel]) return;
    if (data[pixel * 4 + 3] > 0 && darkest(pixel) < 236) return;
    outside[pixel] = 1;
    queue.push(pixel);
  };
  const neighbours = (pixel) => {
    const x = pixel % columns;
    return [
      x > 0 ? pixel - 1 : -1,
      x < columns - 1 ? pixel + 1 : -1,
      pixel - columns,
      pixel + columns,
    ].filter((next) => next >= 0 && next < total);
  };
  for (let x = 0; x < columns; x++) {
    visit(x);
    visit(total - columns + x);
  }
  for (let y = 0; y < rows; y++) {
    visit(y * columns);
    visit(y * columns + columns - 1);
  }
  while (queue.length) neighbours(queue.pop()).forEach(visit);

  // Edge pixels are a mix of the logo and white: turn the white part into
  // transparency, so the edge stays smooth and looks the same on white.
  const edge = new Set();
  for (let pixel = 0; pixel < total; pixel++) {
    if (!outside[pixel]) continue;
    data[pixel * 4 + 3] = 0;
    for (const next of neighbours(pixel)) if (!outside[next]) edge.add(next);
  }
  for (const pixel of edge) {
    if (data[pixel * 4 + 3] < 255) continue;
    // Faint marks around old photo logos are compression noise, not artwork.
    const strength = (255 - darkest(pixel)) / 255;
    const alpha = strength < 0.1 ? 0 : strength;
    for (let channel = 0; channel < 3; channel++) {
      const value = data[pixel * 4 + channel];
      data[pixel * 4 + channel] = alpha
        ? Math.max(0, Math.round((value - (1 - alpha) * 255) / alpha))
        : 255;
    }
    data[pixel * 4 + 3] = Math.round(alpha * 255);
  }
}

async function photo(id, source, logo, box) {
  const trim = frames[id] ?? 0;
  const vector = logo.file.endsWith(".svg");
  let image = sharp(source);
  if (vector) {
    image = image.resize(logo.width, logo.height, { fit: "fill" });
  }
  const pixels = await image.png().toBuffer();
  // The listed size can be smaller than the file's.
  const ratio = (await sharp(pixels).metadata()).width / logo.width;
  const [left, top, columns, rows] = logo.bounds.map((value) =>
    Math.round(value * ratio),
  );
  const { data, info } = await sharp(pixels)
    .extract({
      left: left + trim,
      top: top + trim,
      width: columns - trim * 2,
      height: rows - trim * 2,
    })
    .toColourspace("srgb")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (!vector) clearBackground(data, info.width, info.height);
  const webp = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .resize({
      width: Math.ceil(box.width * density),
      withoutEnlargement: true,
    })
    .webp({ quality: 75, alphaQuality: 40, effort: 6 })
    .toBuffer();
  return `<image x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" preserveAspectRatio="none" href="data:image/webp;base64,${webp.toString("base64")}"/>`;
}

/** Nests a logo's own SVG, with its ids and classes renamed to stay unique. */
function nested(id, source, box) {
  let svg = source
    .replace(/<\?xml[\s\S]*?\?>|<!DOCTYPE[^>]*>|<!--[\s\S]*?-->/g, "")
    .replace(/<metadata[\s\S]*?<\/metadata>/g, "")
    .replace(/<sodipodi:namedview[\s\S]*?(?:\/>|<\/sodipodi:namedview>)/g, "")
    .replace(/\s(?:inkscape|sodipodi):[\w-]+="[^"]*"/g, "")
    .replace(/>\s+</g, "><")
    .trim();
  const prefix = `${id.replace("client-", "c").replace("partner-", "p-")}-`;
  svg = svg
    .replace(/(\sid=["'])/g, `$1${prefix}`)
    .replace(/(url\(\s*["']?#)/g, `$1${prefix}`)
    .replace(/(href=["']#)/g, `$1${prefix}`)
    .replace(
      /(\sclass=["'])([^"']*)/g,
      (_, start, names) =>
        start +
        names
          .trim()
          .split(/\s+/)
          .map((name) => prefix + name)
          .join(" "),
    )
    .replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_, open, css, close) => {
      const scoped = css.replace(/([^{}]*)\{/g, (rule) =>
        rule.replace(/([.#])(?=[A-Za-z_])/g, `$1${prefix}`),
      );
      return open + scoped + close;
    });

  const [opening] = svg.match(/<svg[^>]*>/);
  const attribute = (name) =>
    opening.match(new RegExp(`\\s${name}=["']([^"']*)["']`))?.[1];
  const viewBox =
    attribute("viewBox") ??
    `0 0 ${parseFloat(attribute("width"))} ${parseFloat(attribute("height"))}`;
  const kept = opening
    .slice(4, -1)
    .replace(
      /\s(?:x|y|width|height|viewBox|id|version|xmlns)=["'][^"']*["']/g,
      "",
    )
    .replace(/\s+/g, " ");
  return svg.replace(
    opening,
    () =>
      `<svg${kept} x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" viewBox="${viewBox}">`,
  );
}

async function build(name) {
  const parts = await Promise.all(
    strips[name].map(async (id, index) => {
      const logo = logos[id];
      const source = await readFile(path.join(root, "public", logo.file));
      const [left, top, visibleWidth, visibleHeight] = logo.bounds;
      // The same fit as components/site/company-logo.tsx.
      const scale = Math.min(
        (width * 0.94) / visibleWidth,
        (height * 0.88) / visibleHeight,
      );
      const x = index * (width + gap) + (width - visibleWidth * scale) / 2;
      const y = (height - visibleHeight * scale) / 2;
      if (logo.file.endsWith(".svg")) {
        const svg = nested(id, source.toString(), {
          x: round(x - left * scale),
          y: round(y - top * scale),
          width: round(logo.width * scale),
          height: round(logo.height * scale),
        });
        if (gzipSync(svg).length <= vectorLimit) return svg;
      }
      return photo(id, source, logo, {
        x: round(x),
        y: round(y),
        width: round(visibleWidth * scale),
        height: round(visibleHeight * scale),
      });
    }),
  );
  const total = round(strips[name].length * (width + gap));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${total}" height="${height}" viewBox="0 0 ${total} ${height}">${parts.join("\n")}</svg>\n`;
  // Reject a broken combination before it replaces a working file.
  await sharp(Buffer.from(svg), { unlimited: true }).metadata();
  await mkdir(output, { recursive: true });
  await writeFile(path.join(output, `${name}.svg`), svg);
  const photos = parts.filter((part) => part.startsWith("<image")).length;
  console.log(
    `${name}: ${parts.length - photos} vector, ${photos} WebP, ${Math.round(svg.length / 1024)} KB (${Math.round(gzipSync(svg).length / 1024)} KB gzipped)`,
  );
}

await Promise.all([build("partners"), build("clients")]);
