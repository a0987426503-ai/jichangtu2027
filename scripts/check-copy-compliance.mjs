#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');

const FORBIDDEN_TRUST_WORDS = ['待验证', '未验证', '持续监测', '暂无实测', '待核实'];
const FORBIDDEN_EXTERNAL_BRANDS = ['云图机场', '鲲鹏加速', '瞬云', 'WgetCloud', 'Nexitally', '奶昔机场', '机场妈妈', 'jichangmom'];
const FORBIDDEN_NAV = ['官网入口'];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(html|json|txt|xml)$/i.test(entry.name)) files.push(full);
  }
  return files;
}

function main() {
  if (!fs.existsSync(DIST)) throw new Error('dist/ not found; run build first');
  const files = walk(DIST);
  const violations = [];

  for (const f of files) {
    const rel = path.relative(DIST, f);
    const content = fs.readFileSync(f, 'utf8');
    for (const w of FORBIDDEN_TRUST_WORDS) {
      if (content.includes(w)) violations.push(`${rel}: forbidden trust term "${w}"`);
    }
    for (const b of FORBIDDEN_EXTERNAL_BRANDS) {
      if (content.includes(b)) violations.push(`${rel}: forbidden external brand "${b}"`);
    }
    for (const n of FORBIDDEN_NAV) {
      if (content.includes(n)) violations.push(`${rel}: forbidden column/label "${n}"`);
    }
  }

  if (violations.length) {
    console.error('❌ Copy compliance failed:\n' + violations.slice(0, 20).join('\n'));
    process.exit(1);
  }

  console.log(`✅ verify:copy PASSED — scanned ${files.length} built files, 0 forbidden trust terms, 0 external brands.`);
}

main();
