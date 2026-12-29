// node process5.mjs: cuts the ZAMROK 2 sheets into cells, centers every sprite and packs them into fx.webp, ui.webp, forge.webp and mapicons.webp (4×4 atlases)
import { createRequire } from 'node:module';
import { statSync } from 'node:fs';
const sharp = createRequire('/Users/macdev1/Code/awwards-level-website/package.json')('sharp');
const SRC = 'assets-src/twierdza-hd/', OUT = process.env.OUT || new URL('../../../assets/', import.meta.url).pathname, T = { r: 0, g: 0, b: 0, alpha: 0 };
async function atlas(sheet, out, cell, q = 84) {
  const { data, info } = await sharp(SRC + sheet + '.png').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, on = (i) => data[i * 4 + 3] > 40, lab = new Int32Array(W * H), blobs = [];
  for (let s = 0; s < W * H; s++) { // connected parts; each goes to the cell its middle lies in
    if (lab[s] || !on(s)) continue;
    const id = blobs.length + 1, st = [s]; let n = 0, x0 = W, x1 = 0, y0 = H, y1 = 0; lab[s] = id;
    while (st.length) { const p = st.pop(), x = p % W, y = (p / W) | 0; n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b, k = v * W + u; if (u >= 0 && v >= 0 && u < W && v < H && !lab[k] && on(k)) { lab[k] = id; st.push(k); } } }
    blobs.push({ n, x0, x1, y0, y1, c: Math.min(3, Math.floor(((x0 + x1) / 2 / W) * 4)) + 4 * Math.min(3, Math.floor(((y0 + y1) / 2 / H) * 4)) });
  }
  const parts = [];
  for (let c = 0; c < 16; c++) {
    const B = blobs.filter((b) => b.c === c && b.n > 60); if (!B.length) { console.log(sheet, 'cell', c, 'EMPTY'); continue; }
    const x0 = Math.min(...B.map((b) => b.x0)), x1 = Math.max(...B.map((b) => b.x1)), y0 = Math.min(...B.map((b) => b.y0)), y1 = Math.max(...B.map((b) => b.y1)), w = x1 - x0 + 1, h = y1 - y0 + 1, buf = Buffer.alloc(w * h * 4);
    if (Math.max(w, h) > W * 0.29) console.log(sheet, 'cell', c, 'wide', w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y + y0) * W + x + x0, b = blobs[lab[k] - 1]; if (!b || b.c === c) data.copy(buf, (y * w + x) * 4, k * 4, k * 4 + 4); }
    const im = await sharp(buf, { raw: { width: w, height: h, channels: 4 } }).resize(cell - 8, cell - 8, { fit: 'contain', background: T }).png().toBuffer();
    parts.push({ input: im, left: (c % 4) * cell + 4, top: ((c / 4) | 0) * cell + 4 });
  }
  await sharp({ create: { width: cell * 4, height: cell * 4, channels: 4, background: T } }).composite(parts).webp({ quality: q, alphaQuality: 90, effort: 6 }).toFile(OUT + out);
  console.log(out, parts.length, 'cells', (statSync(OUT + out).size / 1024).toFixed(0), 'KB');
}
await atlas('sheet-fx', 'fx.webp', 192);
await atlas('sheet-ui', 'ui.webp', 128);
await atlas('sheet-ui2', 'ui2.webp', 128);
await atlas('sheet-maps', 'mapicons.webp', 128);
await atlas('sheet-forge', 'forge.webp', 128);
for (const e of ['win', 'lose']) { const f = `emblem-${e}.webp`; await sharp(`${SRC}emblem-${e}.png`).trim().resize(560, 560, { fit: 'inside' }).webp({ quality: 84, alphaQuality: 90, effort: 6 }).toFile(OUT + f); console.log(f, (statSync(OUT + f).size / 1024).toFixed(0), 'KB'); }
