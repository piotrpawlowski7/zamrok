// the page's whole script has to parse (the other tests only run the rules)
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(m[1], { filename: 'index.html', lineOffset: html.slice(0, m.index).split('\n').length - 1 });
console.log('page script parses');
