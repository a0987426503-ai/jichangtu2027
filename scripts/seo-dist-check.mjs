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

function main() {
  const htmlFiles = walkHtml(DIST);
  const titles = new Map();
  const descs = new Map();
  const errors = [];
  let indexableCount = 0;

  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    const html = fs.readFileSync(f, 'utf8');

    const title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
    const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1]?.trim();
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1]?.trim();
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/)?.[1]?.trim();
    const ldJson = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];

    if (!title) errors.push(`${rel}: missing <title>`);
    if (!desc) errors.push(`${rel}: missing meta description`);
    if (!canonical) errors.push(`${rel}: missing canonical`);
    if (!robots) errors.push(`${rel}: missing robots meta`);

    if (!ldJson) {
      errors.push(`${rel}: missing JSON-LD`);
    } else {
      try {
        JSON.parse(ldJson);
      } catch {
        errors.push(`${rel}: invalid JSON-LD`);
      }
    }

    const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
    for (const im of imgs) {
      if (!/\balt="[^"]+"/i.test(im[1])) errors.push(`${rel}: <img> missing non-empty alt`);
    }

    const isNoindex = rel.startsWith('go/') || rel === 'search/index.html' || rel === '404.html' || rel === '404/index.html';
    if (isNoindex) {
      if (!robots?.includes('noindex')) errors.push(`${rel}: expected noindex`);
    } else {
      indexableCount++;
      if (!robots?.includes('index')) errors.push(`${rel}: expected index`);
      if (title) {
        if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`);
        titles.set(title, rel);
      }
      if (desc) {
        if (descs.has(desc)) errors.push(`${rel}: duplicate description with ${descs.get(desc)}`);
        descs.set(desc, rel);
      }
    }
  }

  if (!fs.existsSync(path.join(DIST, 'robots.txt'))) errors.push('Missing robots.txt');
  if (!fs.existsSync(path.join(DIST, 'sitemap-index.xml'))) errors.push('Missing sitemap-index.xml');

  if (errors.length) {
    console.error('❌ SEO audit failed:\n' + errors.slice(0, 20).join('\n'));
    process.exit(1);
  }

  console.log(`✅ verify:seo PASSED — audited ${htmlFiles.length} HTML pages (${indexableCount} unique indexable titles/descriptions, valid canonical/JSON-LD/ALT/robots/sitemap).`);
}

main();
