// node process4.mjs: the bosses of Advanced waves 12 and 16 (320 px) and ZMROK (1024 px), cropped square and turned to face right
import { createRequire } from 'node:module';
import { readFileSync, statSync } from 'node:fs';
const sharp = createRequire('/Users/macdev1/Code/awwards-level-website/package.json')('sharp');
const SRC = 'assets-src/twierdza-hd/', OUT = process.env.OUT || new URL('../../../assets/', import.meta.url).pathname, T = { r: 0, g: 0, b: 0, alpha: 0 };
let sum = 0;
for (const { name } of JSON.parse(readFileSync('jobsE.json', 'utf8'))) {
  const mega = name === 'boss-zmrok', src = await sharp(SRC + name + '.png').ensureAlpha().png().toBuffer(), { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, y0 = info.height, x1 = 0, y1 = 0, solid = 0;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[(y * info.width + x) * 4 + 3] > 24) { solid++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const hs = Math.max(x1 - x0, y1 - y0) / 2 + 6, pad = Math.round(info.width * 0.6);
  const big = await sharp(src).extend({ top: pad, bottom: pad, left: pad, right: pad, background: T }).png().toBuffer();
  const sq = await sharp(big).extract({ left: Math.round((x0 + x1) / 2 - hs + pad), top: Math.round((y0 + y1) / 2 - hs + pad), width: Math.round(hs * 2), height: Math.round(hs * 2) }).png().toBuffer();
  const size = mega ? 1024 : 320;
  await sharp(sq).rotate(90).resize(size, size).webp({ quality: mega ? 86 : 82, alphaQuality: 90, effort: 6 }).toFile(OUT + name + '.webp');
  const kb = statSync(OUT + name + '.webp').size / 1024; sum += kb;
  console.log(name.padEnd(20), `${kb.toFixed(0)} KB`, `${Math.round((solid / info.width / info.height) * 100)}% filled`, `bbox ${x0},${y0},${x1},${y1}`);
}
console.log('total', sum.toFixed(0), 'KB');
