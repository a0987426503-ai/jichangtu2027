#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const KEY = process.env.INDEXNOW_KEY || 'b9a6bcfc9a82bd6a12ec55663ca7dd70';

function main() {
  if (!/^[a-f0-9]{32}$/.test(KEY)) {
    throw new Error(`INDEXNOW_KEY must be a standard 32-char lowercase hex string, got "${KEY}"`);
  }

  const keyFile = path.join(DIST, `${KEY}.txt`);
  if (!fs.existsSync(keyFile)) {
    throw new Error(`Missing IndexNow key file in dist: ${KEY}.txt`);
  }
  const content = fs.readFileSync(keyFile, 'utf8').trim();
  if (content !== KEY) {
    throw new Error('IndexNow key file contents mismatch');
  }

  const sitemapFile = path.join(DIST, 'sitemap-0.xml');
  if (!fs.existsSync(sitemapFile)) {
    throw new Error('Missing dist/sitemap-0.xml');
  }
  const sm = fs.readFileSync(sitemapFile, 'utf8');
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urls.some((u) => u.includes('/go/') || u.includes('/search/'))) {
    throw new Error('Sitemap leaked /go/ or /search/ URLs');
  }

  console.log(`✅ verify:indexnow PASSED — 32-hex key verified (${KEY}), ${urls.length} indexable URLs ready.`);
}

main();
