// Fails if placeholder copy is left in content. Run in CI before launch: npm run check:todos
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const hits = walk('src/content').filter((f) => /TODO\(copy\)/.test(readFileSync(f, 'utf8')));
if (hits.length) { console.error('Placeholder copy remains in:\n' + hits.join('\n')); process.exit(1); }
