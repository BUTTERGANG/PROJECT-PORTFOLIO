// Fail the build when a built page links to something that isn't there.
//
// Runs after `astro build` (npm `postbuild`). It reads every .html file in
// dist/ and checks each internal href, src, srcset and poster:
//   - the target must exist in dist/ (as a file, <path>/index.html or <path>.html)
//   - a #fragment on an internal page link should match an id on that page
//     (reported as a warning, not a failure: the page itself still loads)
//   - relative `.md` links are always errors (docs linking to each other must
//     go through scripts/sync-content.mjs; see FINDINGS.md)
// External URLs, mailto:, tel:, data: and javascript: are not checked.
// Zero dependencies; exits 1 with a list of broken links. Because it runs in
// `npm run build`, a broken link also fails the Replit deploy build, so it
// never ships.

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const ATTR = /\s(href|src|poster|srcset)\s*=\s*"([^"]*)"/gi;
const SKIP = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i; // any scheme, or protocol-relative

async function htmlFiles(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const pageUrl = (file) => {
  const rel = '/' + path.relative(DIST, file).split(path.sep).join('/');
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
};

// Strip <script>, <style> and comments so code samples and inline JS don't count.
const strip = (html) => html.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/gi, '');

async function main() {
  const files = await htmlFiles(DIST);
  const ids = new Map(); // page URL → Set of ids
  const pages = new Map();
  for (const f of files) {
    const html = strip(await fs.readFile(f, 'utf8'));
    pages.set(f, html);
    ids.set(pageUrl(f), new Set([...html.matchAll(/\sid\s*=\s*"([^"]+)"/g)].map((m) => m[1])));
  }

  const resolveFile = async (p) => {
    let decoded;
    try { decoded = decodeURIComponent(p); } catch { return null; }
    const abs = path.join(DIST, decoded);
    if (!abs.startsWith(DIST)) return null;
    for (const c of [abs, path.join(abs, 'index.html'), abs + '.html']) {
      try { if ((await fs.stat(c)).isFile()) return c; } catch { /* next */ }
    }
    return null;
  };

  const broken = [];
  const warnings = [];
  for (const [file, html] of pages) {
    const here = pageUrl(file);
    for (const [, attr, raw] of html.matchAll(ATTR)) {
      const values = attr.toLowerCase() === 'srcset'
        ? raw.split(',').map((s) => s.trim().split(/\s+/)[0]).filter(Boolean)
        : [raw.trim()];
      for (const v of values) {
        const val = v.replace(/&amp;/g, '&');
        if (!val || SKIP.test(val)) continue;
        if (/\.md(?:[#?]|$)/i.test(val)) { broken.push(`${here}  ${attr}="${val}"  (raw .md link)`); continue; }
        const url = new URL(val, 'https://site.invalid' + here);
        const target = await resolveFile(url.pathname);
        if (!target) { broken.push(`${here}  ${attr}="${val}"  (no such file)`); continue; }
        const frag = url.hash.slice(1);
        if (frag && target.endsWith('.html') && attr.toLowerCase() === 'href') {
          const pageIds = ids.get(pageUrl(target));
          if (pageIds && !pageIds.has(decodeURIComponent(frag))) warnings.push(`${here}  href="${val}"  (no #${frag} on page)`);
        }
      }
    }
  }

  for (const w of [...new Set(warnings)].sort()) console.warn('[check-links] warning: ' + w);
  if (broken.length) {
    console.error(`[check-links] ${broken.length} broken link(s):`);
    for (const b of [...new Set(broken)].sort()) console.error('  ' + b);
    process.exit(1);
  }
  console.log(`[check-links] ${files.length} pages, all internal links resolve.`);
}

main().catch((e) => { console.error('[check-links]', e); process.exit(1); });
