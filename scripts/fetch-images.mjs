// Fetches the three new homepage images at build time when they are not in the repo yet.
// They were generated with Higgsfield and are converted to WebP here with sharp.
// Once the .webp files are committed to public/images/gen/, this script simply skips them.
import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_3DLyOkHXlAn1BkkyaJVkmA0rjMv/';
const images = [
  { file: 'hero-space.webp', src: 'hf_20261210_105124_99244d7a-269d-40f8-acaa-5c5f8a64d4e8.png', width: 2560, quality: 82 },
  { file: 'showroom.webp', src: 'hf_20261210_105037_ba3f22a1-4fb2-4d8a-9899-7e090badd5e7.png', width: 1344, quality: 84 },
  { file: 'retail-media.webp', src: 'hf_20261210_105136_856b0737-4058-4210-a56e-21a1e175d5d4.png', width: 1344, quality: 84 },
];

for (const img of images) {
  const out = new URL(`../public/images/gen/${img.file}`, import.meta.url);
  if (existsSync(out)) { console.log(`[images] ${img.file} already present`); continue; }
  try {
    const res = await fetch(CDN + img.src);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const webp = await sharp(buf).resize({ width: img.width }).webp({ quality: img.quality }).toBuffer();
    await writeFile(out, webp);
    console.log(`[images] ${img.file} fetched (${Math.round(webp.length / 1024)} KB)`);
  } catch (e) {
    console.warn(`[images] could not fetch ${img.file}: ${e.message}`);
  }
}
