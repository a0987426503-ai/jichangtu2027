#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');
const SITE_ORIGIN = (process.env.SITE_ORIGIN || 'https://jichangtu2027.top').replace(/\/+$/, '');
const HOST = new URL(SITE_ORIGIN).hostname;
const KEY = process.env.INDEXNOW_KEY || 'b9a6bcfc9a82bd6a12ec55663ca7dd70';

function readUrlsFromSitemaps() {
  const indexCandidates = ['sitemap-index.xml', 'sitemap.xml'];
  const urls = new Set();

  for (const name of indexCandidates) {
    const file = path.join(DIST, name);
    if (!fs.existsSync(file)) continue;
    const xml = fs.readFileSync(file, 'utf8');
    if (xml.includes('<sitemapindex')) {
      for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const subName = path.basename(new URL(m[1].trim()).pathname);
        const subPath = path.join(DIST, subName);
        if (fs.existsSync(subPath)) {
          const subXml = fs.readFileSync(subPath, 'utf8');
          for (const u of subXml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
            urls.add(u[1].trim());
          }
        }
      }
    } else {
      for (const u of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        urls.add(u[1].trim());
      }
    }
    if (urls.size > 0) break;
  }

  if (urls.size === 0 && fs.existsSync(path.join(DIST, 'sitemap-0.xml'))) {
    const subXml = fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8');
    for (const u of subXml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      urls.add(u[1].trim());
    }
  }

  return [...urls];
}

async function main() {
  const urlList = readUrlsFromSitemaps();
  if (urlList.length === 0) {
    throw new Error('No sitemap URLs found in dist/. Run "npm run build" first.');
  }

  console.log(`Prepared IndexNow payload for ${urlList.length} URLs from dist sitemap (key=${KEY}).`);
  if (!process.argv.includes('--push')) {
    console.log('Dry-run complete (pass --push to submit to https://api.indexnow.org/indexnow).');
    return;
  }

  const batchSize = 10000;
  for (let i = 0; i < urlList.length; i += batchSize) {
    const chunk = urlList.slice(i, i + batchSize);
    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: `${SITE_ORIGIN}/${KEY}.txt`,
      urlList: chunk,
    };

    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const body = await res.text();
    console.log(`IndexNow batch ${Math.floor(i / batchSize) + 1}: HTTP ${res.status}${body ? ` | ${body}` : ''}`);
    if (res.status !== 200 && res.status !== 202 && !process.argv.includes('--allow-pending-dns')) {
      process.exitCode = 1;
    }
  }
}

main();
