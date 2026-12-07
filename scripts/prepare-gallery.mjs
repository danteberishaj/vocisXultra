/**
 * Concert gallery: turn the original camera photos into web copies.
 *
 *   node scripts/prepare-gallery.mjs
 *
 * Reads every JPG in SOURCE (the originals, never modified) and writes a
 * resized WebP to OUTPUT, named after the number at the end of the original
 * file name: "photo12.JPG" → "photo-12.webp", "phto35.JPG" → "photo-35.webp".
 *
 * The originals are ~6 MB each; the copies are 2560 px wide — sharp on a
 * 4K-ish projector and a large monitor — at a few hundred KB. Camera
 * metadata (GPS, device) is stripped, and EXIF rotation is applied so
 * portrait shots stand upright.
 *
 * Safe to re-run: existing copies are overwritten, originals are only read.
 * The order and captions on the site live in src/lib/concert-gallery.ts.
 */
import sharp from "sharp";
import { mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const SOURCE = "public/images/concerts/upcoming concert";
const OUTPUT = "public/images/concerts/harmonium-1897";
const MAX_WIDTH = 2560;

mkdirSync(OUTPUT, { recursive: true });

const kb = (bytes) => Math.round(bytes / 1024) + " KB";
const files = readdirSync(SOURCE).filter((f) => /\.jpe?g$/i.test(f));
let total = 0;

for (const file of files) {
  const number = file.match(/(\d+)\.jpe?g$/i)?.[1];
  if (!number) {
    console.log("skip (no number in name):", file);
    continue;
  }
  const out = path.join(OUTPUT, `photo-${number.padStart(2, "0")}.webp`);
  const info = await sharp(path.join(SOURCE, file))
    .rotate()
    .resize({ width: MAX_WIDTH, height: MAX_WIDTH, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  total += info.size;
  console.log(`${file.padEnd(22)} → ${out}  ${info.width}x${info.height}  ${kb(info.size)}`);
}

const originals = files.reduce((sum, f) => sum + statSync(path.join(SOURCE, f)).size, 0);
console.log(`\n${files.length} photos · originals ${kb(originals)} · web copies ${kb(total)}`);
