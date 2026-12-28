// node tune.mjs [maps, e.g. 1,4,7 | all] [runs]: finds each map's Advanced enemy HP so that on Średni a combo + spell player wins 90%+ and one who ignores spells 40%+
// LATE=1 finds instead how fast health climbs on waves 13-20: of the games that hold wave 12, a combo + spell player wins 80%+ on Średni and 90%+ on Łatwy
// FIX=1 only reports the current values
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { makeBot } from './bot.mjs';
const dir = mkdtempSync(join(tmpdir(), 'td-')), here = new URL('.', import.meta.url).pathname;
execFileSync('node', [here + 'extract.mjs', join(dir, 'c.mjs')]);
const G = await import(join(dir, 'c.mjs')), run = makeBot(G);
const maps = !process.argv[2] || process.argv[2] === 'all' ? G.MAPS.map((_, i) => i).filter((i) => !G.MAPS[i].hidden) : process.argv[2].split(',').map((x) => x - 1), RUNS = +(process.argv[3] || 20);
const rate = (m, diff, o, n = RUNS) => { let w = 0; for (let i = 0; i < n; i++) if (run(m, diff, { random: 8, combo: 20, ...o }, 5000 + i * 37, { adv: true }).over === 'win') w++; return w / n; };
const pc = (x) => `${Math.round(x * 100)}%`.padStart(4);
const held = (m, diff, n = RUNS) => { let w = 0, h = 0; for (let i = 0; i < n; i++) { const S = run(m, diff, { random: 8, combo: 20, spells: true }, 5000 + i * 37, { adv: true }); if (S.wave > 12) h++; if (S.over === 'win') w++; } return h ? w / h : 0; };
for (const m of maps) {
  const A = G.ADV_MAPS[G.MAPS[m].id];
  if (process.env.LATE) {
    let lo = 1.02, hi = 1.22;
    for (let i = 0; i < 5; i++) { A.late = (lo + hi) / 2; if (held(m, 'normal') >= 0.8 && held(m, 'easy') >= 0.9) lo = A.late; else hi = A.late; }
    A.late = Math.floor(lo * 100) / 100;
  } else if (!process.env.FIX) {
    let lo = 0.2, hi = 2;
    for (let i = 0; i < 7; i++) { A.hp = (lo + hi) / 2; if (rate(m, 'normal', { spells: true }) >= 0.9 && rate(m, 'normal', {}) >= 0.4) lo = A.hp; else hi = A.hp; }
    A.hp = Math.floor(lo * 20) / 20;
  }
  console.log(`${String(m + 1).padStart(2)} ${G.MAPS[m].id.padEnd(11)} hp ${A.hp.toFixed(2)} late ${(A.late || 1.12).toFixed(2)} | spells: easy ${pc(rate(m, 'easy', { spells: true }))} normal ${pc(rate(m, 'normal', { spells: true }))} hard ${pc(rate(m, 'hard', { spells: true }))} hell ${pc(rate(m, 'hell', { spells: true }))} | no spells: normal ${pc(rate(m, 'normal', {}))} | no combos: ${pc(rate(m, 'normal', { spells: true, combo: 0, random: 12 }))}`);
}
