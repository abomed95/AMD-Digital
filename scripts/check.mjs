// Post-build checks: internal links & assets resolve, anchors exist, one <h1> per page,
// unique titles/descriptions, no inline style attributes (CSP), hreflang reciprocity.
// Usage: node scripts/check.mjs   (after build)
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const errors = [];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const exists = async (p) => { try { await stat(p); return true; } catch { return false; } };

function resolveTarget(pathname) {
  if (pathname.endsWith('/')) return join(DIST, pathname, 'index.html');
  return join(DIST, pathname);
}

const files = (await walk(DIST)).filter((f) => f.endsWith('.html'));
const docs = new Map();
for (const f of files) docs.set(f, await readFile(f, 'utf8'));

const titles = new Map();
const descs = new Map();

for (const [file, html] of docs) {
  const rel = '/' + relative(DIST, file).replace(/index\.html$/, '');
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) errors.push(`${rel}: ${h1s} <h1> elements`);
  if (/\sstyle="/.test(html)) errors.push(`${rel}: inline style attribute (blocked by CSP)`);
  if (/<script(?![^>]*(src=|application\/ld\+json))/.test(html)) errors.push(`${rel}: inline script (blocked by CSP)`);

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) errors.push(`${rel}: missing <title>`);
  if (!desc) errors.push(`${rel}: missing meta description`);
  if (!/noindex/.test(html)) {
    if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`); else titles.set(title, rel);
    if (descs.has(desc)) errors.push(`${rel}: duplicate description with ${descs.get(desc)}`); else descs.set(desc, rel);
  }

  // JSON-LD must parse
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${rel}: invalid JSON-LD (${e.message})`); }
  }

  // ids on this page
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const dupIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((v, i, a) => a.indexOf(v) !== i);
  if (dupIds.length) errors.push(`${rel}: duplicate ids ${[...new Set(dupIds)].join(', ')}`);

  // aria-controls / aria-describedby / label[for] targets
  for (const m of html.matchAll(/(?:aria-controls|aria-describedby|aria-labelledby|for)="([^"]+)"/g)) {
    for (const id of m[1].split(/\s+/)) if (!ids.has(id)) errors.push(`${rel}: reference to missing id #${id}`);
  }

  // internal links & assets
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(raw)) {
      if (raw.startsWith('https://amd-digital.tech')) {
        // absolute self links (canonical, og, hreflang): verify the target exists
        const u = new URL(raw);
        if (!(await exists(resolveTarget(u.pathname)))) errors.push(`${rel}: absolute link to missing ${u.pathname}`);
      }
      continue;
    }
    const u = new URL(raw, 'https://x' + rel);
    if (raw.startsWith('#')) {
      if (raw.length > 1 && !ids.has(raw.slice(1))) errors.push(`${rel}: missing anchor ${raw}`);
      continue;
    }
    const target = resolveTarget(u.pathname);
    if (!(await exists(target))) { errors.push(`${rel}: broken link ${raw}`); continue; }
    if (u.hash && target.endsWith('.html')) {
      const th = docs.get(target) || '';
      if (!new RegExp(`\\sid="${u.hash.slice(1)}"`).test(th)) errors.push(`${rel}: missing anchor ${raw}`);
    }
  }

  // hreflang reciprocity
  for (const m of html.matchAll(/<link rel="alternate" hreflang="(en|fr)" href="https:\/\/amd-digital\.tech([^"]+)">/g)) {
    const t = docs.get(resolveTarget(m[2]));
    const canon = (html.match(/<link rel="canonical" href="https:\/\/amd-digital\.tech([^"]+)">/) || [])[1];
    if (t && canon && !t.includes(`href="https://amd-digital.tech${canon}"`)) errors.push(`${rel}: hreflang ${m[1]} target ${m[2]} does not link back`);
  }
}

for (const f of ['sitemap.xml', 'robots.txt', '404.html', 'site.webmanifest']) {
  if (!(await exists(join(DIST, f)))) errors.push(`missing ${f}`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`✓ ${docs.size} HTML files checked: links, anchors, headings, metadata, JSON-LD, hreflang OK`);
