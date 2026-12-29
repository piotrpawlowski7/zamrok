// node fair.mjs [maps | all] [runs]: finds FAIR, the enemy health per map and difficulty in the 20-wave game. FIX=1 only measures, on other seeds
// Łatwy: a novice nearly always wins · Średni: a casual player (no spells, combos by accident) wins about 2 games in 3
// Trudny: a good player (combos and spells) wins about 4 in 5 · Koszmar: a good player wins about every other game
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { makeBot } from './bot.mjs';
const out = join(mkdtempSync(join(tmpdir(), 'td-')), 'c.mjs');
execFileSync('node', [new URL('extract.mjs', import.meta.url).pathname, out]);
const G = await import(out), run = makeBot(G), N = +(process.argv[3] || 40), FIX = !!process.env.FIX, seed = FIX ? 77000 : 900;
const maps = !process.argv[2] || process.argv[2] === 'all' ? G.MAPS.map((_, i) => i).filter((i) => !G.MAPS[i].hidden) : process.argv[2].split(',').map((x) => x - 1);
const P = { novice: { random: 24, combo: 0, density: 0.5, noSpec: true }, casual: { random: 16, combo: 0 }, good: { random: 8, combo: 20, spells: true } };
const TREE = process.env.TREE ? process.env.TREE.split(',').map(Number) : null; // TREE=5,5,5 FIX=1: win rates with that much of the Forge
const rate = (m, d, who) => { let w = 0; for (let r = 0; r < N; r++) if (run(m, d, P[who], seed + r * 53, { adv: true, tree: TREE }).over === 'win') w++; return w / N; };
const WANT = [['easy', 'novice', 0.92], ['normal', 'casual', 0.67], ['hard', 'good', 0.8], ['hell', 'good', 0.5]], pc = (x) => `${Math.round(x * 100)}%`.padStart(4);
for (const m of maps) {
  const id = G.MAPS[m].id;
  if (!FIX) {
    const K = (G.FAIR[id] = [0.75, 1, 1, 1]);
    WANT.forEach(([d, who, want], i) => { let lo = 0.3, hi = i ? 1.3 : 0.75; for (let s = 0; s < 6; s++) { K[i] = (lo + hi) / 2; if (rate(m, d, who) >= want) lo = K[i]; else hi = K[i]; } K[i] = Math.round((lo + hi) * 50) / 100; });
    for (let i = 2; i >= 0; i--) K[i] = Math.min(K[i], Math.floor((K[i + 1] * G.DIFFS[G.DIFF_KEYS[i + 1]].hp * 88) / G.DIFFS[G.DIFF_KEYS[i]].hp) / 100); // every step up has to feel like one
  }
  console.log(String(m + 1).padStart(2), `${id}: [${(G.FAIR[id] || []).join(', ')}],`.padEnd(36), G.DIFF_KEYS.map((d) => `${d}: ${Object.keys(P).map((w) => pc(rate(m, d, w))).join('/')}`).join(' | '));
}
