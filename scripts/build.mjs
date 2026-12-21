// Static site generator for amd-digital.tech — zero dependencies.
// Usage: node scripts/build.mjs   → writes the complete site to dist/
import { rm, mkdir, writeFile, cp, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL } from '../src/data.mjs';
import { allPages, layout } from '../src/render.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

async function main() {
  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });
  await cp(join(ROOT, 'public'), DIST, { recursive: true });

  // Cache-busting version derived from CSS + JS content.
  const css = await readFile(join(ROOT, 'public/assets/css/style.css'));
  const js = await readFile(join(ROOT, 'public/assets/js/main.js'));
  const version = createHash('sha1').update(css).update(js).digest('hex').slice(0, 8);

  const pages = allPages(version);
  for (const page of pages) {
    const file = page.file || join(page.path.replace(/^\//, ''), 'index.html');
    const out = join(DIST, file);
    await mkdir(dirname(out), { recursive: true });
    let html = layout(page);
    // French typography: non-breaking space before high punctuation and inside guillemets.
    if (page.lang === 'fr') html = html.replace(/ ([:;?!»])/g, '\u00A0$1').replace(/« /g, '«\u00A0');
    await writeFile(out, html);
  }

  // Sitemap with hreflang alternates (indexable pages only).
  const indexable = pages.filter((p) => !p.noindex);
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexable.map((p) => `  <url>
    <loc>${SITE_URL}${p.path}</loc>
    <lastmod>${today}</lastmod>
${Object.entries(p.alt).map(([l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${href}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${p.alt.en}"/>
  </url>`).join('\n')}
</urlset>
`;
  await writeFile(join(DIST, 'sitemap.xml'), sitemap);
  await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /contact/thank-you/\nDisallow: /fr/contact/merci/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

  console.log(`Built ${pages.length} pages (${indexable.length} in sitemap) → dist/  [v${version}]`);
}

main().catch((err) => { console.error(err); process.exit(1); });
