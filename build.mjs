// Builds the static site into dist/. No dependencies, Node 18+.
// Reads every JSON file in content/, bundles them into dist/site.json,
// and copies public/ (images) and src/ (app.js, style.css, index.html).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const site = {};
for (const f of readdirSync('content')) {
  if (f.endsWith('.json')) site[basename(f, '.json')] = read(join('content', f));
}
site.projects = readdirSync('content/projects')
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({ slug: basename(f, '.json'), ...read(join('content/projects', f)) }))
  .sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999) || a.slug.localeCompare(b.slug));

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
if (existsSync('public')) cpSync('public', 'dist', { recursive: true });
cpSync('src', 'dist', { recursive: true });
writeFileSync('dist/site.json', JSON.stringify(site));
writeFileSync('dist/_redirects', '/* /index.html 200\n');
console.log(`Built ${site.projects.length} project(s) into dist/`);
