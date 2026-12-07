/**
 * Derives every logo/icon asset in `public/` from the master artwork.
 *
 *   npm run assets:logo
 *
 * ── THE LOGO (since 7 December 2026) ────────────────────────────────────────
 * Basil, the leaf, is the logo ("the logo is now basil"). Two masters in
 * `assets/`, both the same drawing:
 *   Logo2.0.png          the square as drawn: Basil on his soft green ground
 *   Logo2.0-cutout.png   Basil alone on transparency, the green ground taken
 *                        off (it is one flat colour, #CFE9BC), cropped tight
 * The cut-out is made once, alongside the app's copies of the logo; rerun this
 * script whenever either master is replaced. The old mortar-and-pestle lockup
 * (`assets/Logo.png`) is kept only as history.
 *
 * ── WHY THIS ISN'T IN `prebuild` ────────────────────────────────────────────
 * It needs `sharp`, which is only an *optional* dependency of Next. It happens
 * to be installed here, but a fresh `npm ci` on a platform without a prebuilt
 * binary would skip it — and a build that dies because an icon can't be redrawn
 * is a bad trade. The outputs are committed instead.
 *
 * ── WHAT IT EMITS ───────────────────────────────────────────────────────────
 *   logo.png              Basil on transparency, square (the site's structured
 *                         data names it as the organisation's logo)
 *   logo-mark.png         Basil on transparency, square, small (nav, footer,
 *                         about badge, and the share image's corner)
 *   icon-32.png           browser tab
 *   icon-192.png          Android home screen / manifest
 *   icon-512.png          manifest, install prompts, high-DPI tabs
 *   apple-touch-icon.png  iOS home screen
 * The four icons are the square as drawn, green ground and all: at tab size a
 * transparent figure reads as a thin smudge, and it matches the app's icon.
 *
 * `assets/` is the source-material folder — masters live there, `public/` only
 * ever holds what the site actually serves.
 */

import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SQUARE = join(ROOT, 'assets', 'Logo2.0.png');
const CUTOUT = join(ROOT, 'assets', 'Logo2.0-cutout.png');
const PUBLIC_DIR = join(ROOT, 'public');

const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

const written = [];

const write = (name, buffer) => {
  writeFileSync(join(PUBLIC_DIR, name), buffer);
  written.push(`${name} (${(buffer.length / 1024).toFixed(1)} KB)`);
};

/** Basil, centred on a transparent square, `padding` of it left clear. */
const basilOnSquare = async (size, padding) => {
  const inner = Math.round(size * (1 - padding * 2));
  const basil = await sharp(CUTOUT)
    .resize(inner, inner, { fit: 'contain', background: TRANSPARENT })
    .png()
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: TRANSPARENT } })
    .composite([{ input: basil, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
};

/** The square as drawn, at `size`. */
const square = (size) => sharp(SQUARE).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

write('logo.png', await basilOnSquare(512, 0.04));

/*
 * On-page mark (nav, footer, about badge). It renders at 16–32 CSS px, so 160
 * covers 4× DPR. Next to no padding, so he optically aligns with the wordmark
 * beside him.
 */
write('logo-mark.png', await basilOnSquare(160, 0.02));

for (const size of [32, 192, 512]) {
  write(`icon-${size}.png`, await square(size));
}

/* iOS rounds its own corners off the full-bleed square, as on the app icon. */
write('apple-touch-icon.png', await square(180));

console.log(written.map((line) => `Wrote public/${line}`).join('\n'));
