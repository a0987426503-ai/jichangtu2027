#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const LOCKED_IDS = [
  'huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan',
  'shandianshu', 'shanyue', 'jilian', 'guangsuyun', 'yinxingren',
  'feiv', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang',
  'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili',
];

const EXPECTED_SHANYUE_PLANS = [
  { id: 'shanyue-monthly-5g', period: 'month', price: 8, dataGb: 5 },
  { id: 'shanyue-monthly-150g', period: 'month', price: 24, dataGb: 150 },
  { id: 'shanyue-monthly-300g', period: 'month', price: 44, dataGb: 300 },
  { id: 'shanyue-monthly-600g', period: 'month', price: 84, dataGb: 600 },
  { id: 'shanyue-annual-60g', period: 'year', price: 96, dataGb: 60 },
  { id: 'shanyue-annual-1tb', period: 'year', price: 134, dataGb: 1024 },
];

function assert(cond, msg) {
  if (!cond) throw new Error(`DATA GUARD FAILED: ${msg}`);
}

function sha256File(relPath) {
  return crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relPath))).digest('hex');
}

function main() {
  const providers = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/providers.json'), 'utf8'));
  const plans = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/plans.json'), 'utf8'));
  const aff = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/aff-links.json'), 'utf8'));
  const coupons = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/coupons.json'), 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/sync-manifest.json'), 'utf8'));
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/articles/registry.json'), 'utf8'));
  const faqs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/faqs/faqs.json'), 'utf8'));

  assert(providers.length === 20, `Expected 20 providers, got ${providers.length}`);
  assert(providers[0].id === 'huanqiuti' && providers[0].rankReference === 1, 'Rank #1 must be huanqiuti');
  providers.forEach((p, idx) => {
    assert(p.id === LOCKED_IDS[idx], `Provider mismatch at ${idx}: ${p.id}`);
    assert(p.rankReference === idx + 1, `Rank mismatch for ${p.id}`);
  });

  assert(plans.length === 63, `Expected 63 plans, got ${plans.length}`);
  const idSet = new Set(LOCKED_IDS);
  plans.forEach((pl) => assert(idSet.has(pl.brandId), `Forbidden brandId in plans: ${pl.brandId}`));

  const shanyueProvider = providers.find((p) => p.id === 'shanyue');
  assert(
    shanyueProvider && shanyueProvider.rankReference === 7 && shanyueProvider.discountCode === 'shanyue',
    'Shanyue rank #7 or coupon code lock failed'
  );
  const shanyuePlans = plans.filter((p) => p.brandId === 'shanyue');
  assert(shanyuePlans.length === 6, `Expected 6 shanyue plans, got ${shanyuePlans.length}`);
  for (const exp of EXPECTED_SHANYUE_PLANS) {
    const f = shanyuePlans.find((x) => x.id === exp.id);
    assert(f && f.price === exp.price && f.dataGb === exp.dataGb && f.period === exp.period, `Shanyue plan mismatch ${exp.id}`);
  }

  assert(aff.officialBrandsAff.length === 20, 'Expected 20 officialBrandsAff');
  const shanyueAff = aff.officialBrandsAff.find((x) => x.brandId === 'shanyue');
  assert(
    shanyueAff && shanyueAff.affiliateUrl === 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp',
    'Shanyue AFF URL lock failed'
  );

  // Verify SHA-256 manifest checksums
  assert(sha256File('src/data/core/providers.json') === manifest.checksums.providers.sha256, 'providers.json SHA-256 mismatch');
  assert(sha256File('src/data/core/plans.json') === manifest.checksums.plans.sha256, 'plans.json SHA-256 mismatch');
  assert(sha256File('src/data/core/aff-links.json') === manifest.checksums.affLinks.sha256, 'aff-links.json SHA-256 mismatch');
  assert(sha256File('src/data/core/coupons.json') === manifest.checksums.coupons.sha256, 'coupons.json SHA-256 mismatch');
  assert(sha256File('src/data/core/raw-aff-links.json') === manifest.checksums.rawAffLinks.sha256, 'raw-aff-links.json SHA-256 mismatch');
  assert(sha256File('src/data/core/data-issues-ledger.json') === manifest.checksums.ledger.sha256, 'data-issues-ledger.json SHA-256 mismatch');

  // Guangsuyun AMM boundary lock
  const gsy = providers.find((x) => x.id === 'guangsuyun');
  assert(
    gsy &&
      gsy.discountCode === 'AMM' &&
      gsy.discountBenefit === '新人注册8折' &&
      gsy.discountVerificationStatus === 'recorded_pending_checkout',
    'guangsuyun AMM boundary check failed'
  );
  assert(coupons.length === 20, 'Expected 20 coupon records');

  assert(registry.length === 250, `Expected 250 registry entries, got ${registry.length}`);
  assert(new Set(registry.map((x) => x.slug)).size === 250, 'Duplicate article slugs in registry');
  assert(faqs.length >= 550, `Expected >= 550 FAQs, got ${faqs.length}`);
  assert(new Set(faqs.map((f) => f.question)).size === faqs.length, 'Duplicate FAQ questions found');

  console.log(`✅ verify:data PASSED — 20 providers (#1 huanqiuti, #7 shanyue), 63 plans (6 shanyue), 20 AFFs, 6 SHA-256 locks, 250 registry, ${faqs.length} unique FAQs.`);
}

main();
