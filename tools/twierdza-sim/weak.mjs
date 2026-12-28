// weak players on Łatwy: casual = few combos, no spells, loose placement; novice = also builds fewer towers and never uses level 4
// node weak.mjs [runs]: Łatwy and Średni have to be fair to such players too, not only to the good bot of tune.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { makeBot } from './bot.mjs';
const out = join(mkdtempSync(join(tmpdir(), 'td-')), 'c.mjs');
execFileSync('node', [new URL('extract.mjs', import.meta.url).pathname, out]);
const G = await import(out), run = makeBot(G), N = +(process.argv[2] || 24);
const P = { casual: { random: 16, combo: 0 }, novice: { random: 24, combo: 0, density: 0.5, noSpec: true } };
for (const [i, m] of G.MAPS.entries()) if (!m.hidden) console.log(m.id.padEnd(11), ['easy', 'normal'].flatMap((d) => Object.entries(P).map(([k, o]) => {
  let w = 0; for (let r = 0; r < N; r++) if (run(i, d, o, 900 + r * 53, { adv: true }).over === 'win') w++;
  return `${d}/${k} ${Math.round((w / N) * 100)}%`;
})).join(' | '));
