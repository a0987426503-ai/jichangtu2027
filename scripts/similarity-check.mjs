#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function extractVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, '')
    .trim();
}

function ngrams(str, n = 10) {
  const set = new Set();
  for (let i = 0; i <= str.length - n; i++) {
    set.add(str.slice(i, i + n));
  }
  return set;
}

function overlapRate(aStr, bStr) {
  const a = ngrams(aStr, 10);
  const b = ngrams(bStr, 10);
  if (!a.size || !b.size) return 0;
  let hit = 0;
  for (const g of a) if (b.has(g)) hit++;
  return (hit / Math.min(a.size, b.size)) * 100;
}

function main() {
  const tokensCss = fs.readFileSync(path.join(ROOT, 'src/styles/tokens.css'), 'utf8');
  if (tokensCss.includes('--zn-') || tokensCss.includes('--zh-')) {
    throw new Error('CSS token namespace leakage detected (--zn- or --zh-)');
  }

  const jtHome = extractVisibleText(fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'));
  const peersDir = process.env.PEERS_PARENT_DIR || path.resolve(ROOT, '..');
  const peers = [
    { name: 'tiziznz2027.mom', path: path.join(peersDir, 'tiziznz2027.mom', 'dist', 'index.html') },
    { name: 'tizizhijia2027.click', path: path.join(peersDir, 'tizizhijia2027.click', 'dist', 'index.html') },
    { name: '2027kexueshangwang.homes', path: path.join(peersDir, '2027kexueshangwang.homes', 'dist', 'index.html') },
  ];

  const report = [];
  for (const peer of peers) {
    if (!fs.existsSync(peer.path)) continue;
    const peerTxt = extractVisibleText(fs.readFileSync(peer.path, 'utf8'));
    const rate = overlapRate(jtHome, peerTxt);
    report.push(`${peer.name}: ${rate.toFixed(2)}%`);
    if (rate >= 5.0) {
      throw new Error(`Homepage 10-gram similarity vs ${peer.name} too high: ${rate.toFixed(2)}%`);
    }
  }

  console.log(`✅ verify:similarity PASSED — --jt-* isolated; 10-gram overlap vs historical sites: ${report.join(' | ')}`);
}

main();
