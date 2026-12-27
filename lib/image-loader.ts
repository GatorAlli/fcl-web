"use client";

import type { ImageLoaderProps } from "next/image";
import manifest from "./image-manifest.json";

/** Content hash, then the available widths. A final 0 means the original file. */
type Entry = [hash: string, ...widths: number[]];

const entries = manifest as unknown as Record<string, Entry>;

/**
 * Points every `next/image` at the resized copies made by
 * `scripts/optimize-images.mjs`, since the static host cannot resize images.
 * A hero photo's name with `.avif` gives its AVIF copies.
 * Files without copies (SVGs, images already small) are served as they are.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const entry = entries[src];
  if (!entry) return src;
  const [hash, ...widths] = entry;
  const match = widths.find((available) => available >= width) ?? widths.at(-1);
  if (!match) return src;
  const name = src.replace(/^\/assets\//, "").replace(/\.\w+$/, "");
  const format = src.endsWith(".avif") ? "avif" : "webp";
  return `/assets/optimized/${name}.${hash}-${match}.${format}`;
}
