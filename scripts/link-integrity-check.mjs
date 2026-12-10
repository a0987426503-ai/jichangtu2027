#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, out);
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function targetExists(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || !clean.startsWith('/')) return true;
  const trimmed = clean.replace(/^\/+/, '');
  if (!trimmed) return fs.existsSync(path.join(DIST, 'index.html'));
  const candidates = [
    path.join(DIST, trimmed),
    path.join(DIST, trimmed, 'index.html'),
    path.join(DIST, `${trimmed}.html`),
  ];
  return candidates.some((c) => fs.existsSync(c));
}

function main() {
  const htmlFiles = walkHtml(DIST);
  const broken = [];

  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    const html = fs.readFileSync(f, 'utf8');
    const hrefs = [...html.matchAll(/\bhref="([^"]+)"/g)].map((m) => m[1]);
    for (const h of hrefs) {
      if (h.startsWith('http://') || h.startsWith('https://') || h.startsWith('#') || h.startsWith('mailto:')) continue;
      if (!targetExists(h)) broken.push(`${rel} -> ${h}`);
    }
  }

  if (broken.length) {
    console.error('❌ Broken internal links:\n' + broken.slice(0, 25).join('\n'));
    process.exit(1);
  }

  console.log(`✅ verify:links PASSED — checked all internal links across ${htmlFiles.length} HTML pages, 0 broken links.`);
}

main();
