#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const UPSTREAM =
  process.env.CORE_UPSTREAM_DIR || path.resolve(ROOT, '..', 'tizizhijia2027.click', 'src', 'data', 'core');
const TARGET = path.join(ROOT, 'src', 'data', 'core');

const FILES = [
  { key: 'providers', name: 'providers.json' },
  { key: 'plans', name: 'plans.json' },
  { key: 'affLinks', name: 'aff-links.json' },
  { key: 'rawAffLinks', name: 'raw-aff-links.json' },
  { key: 'coupons', name: 'coupons.json' },
  { key: 'ledger', name: 'data-issues-ledger.json' },
];

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function main() {
  fs.mkdirSync(TARGET, { recursive: true });
  const checksums = {};

  for (const item of FILES) {
    const srcPath = path.join(UPSTREAM, item.name);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing upstream core snapshot: ${srcPath}`);
    }
    const buf = fs.readFileSync(srcPath);
    const dstPath = path.join(TARGET, item.name);
    fs.writeFileSync(dstPath, buf);
    checksums[item.key] = {
      file: `src/data/core/${item.name}`,
      sha256: sha256(buf),
      bytes: buf.length,
    };
  }

  const manifest = {
    schemaVersion: '1.0.0',
    project: '机场图 (jichangtu2027.top)',
    importMode: 'read_only_core_20_snapshot',
    lockedAt: '2026-12-10T17:45:00.000Z',
    upstreamOrigin: UPSTREAM,
    officialProvidersCount: 20,
    plansCount: 61,
    flagshipRank1Id: 'huanqiuti',
    shanyuePlansCount: 4,
    shanyueLockedAffUrl: 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp',
    guangsuyunCouponLock: {
      code: 'AMM',
      benefit: '新人注册8折',
      verificationStatus: 'recorded_pending_checkout',
    },
    excludedCandidatePoolCount: 3,
    checksums,
  };

  fs.writeFileSync(
    path.join(TARGET, 'sync-manifest.json'),
    JSON.stringify(manifest, null, 2) + '\n',
    'utf8'
  );
  console.log('✅ Core 20 snapshot imported read-only with SHA-256 manifest locked.');
}

main();
