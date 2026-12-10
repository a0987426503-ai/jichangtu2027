#!/usr/bin/env node
/**
 * TASK 04 全量文章质量、YAML/JSON 语法、内容唯一性与核心数据保护审计脚本
 * 运行: node scripts/audit-articles.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { parse as parseYaml } from 'yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const REGISTRY_PATH = path.join(ROOT, 'src/data/articles/registry.json');
const PROVIDERS_PATH = path.join(ROOT, 'src/data/core/providers.json');
const PLANS_PATH = path.join(ROOT, 'src/data/core/plans.json');
const PILLAR_1_PATH = path.join(ROOT, 'src/data/articles/pillars-part1.ts');
const PILLAR_2_PATH = path.join(ROOT, 'src/data/articles/pillars-part2.ts');
const BATCHES_DIR = path.join(ROOT, 'src/data/articles/batches');

const FORBIDDEN_TRUST_WORDS = ['待验证', '未验证', '持续监测', '暂无实测', '待核实'];
const FORBIDDEN_EXTERNAL_BRANDS = ['云图机场', '鲲鹏加速', '瞬云', 'WgetCloud', 'Nexitally', '奶昔机场', '机场妈妈', 'jichangmom'];

const VALID_STATIC_ROUTES = new Set([
  '/', '/atlas/', '/rankings/', '/compare/', '/calculator/', '/coupons/', '/scenarios/',
  '/diagrams/', '/faq/', '/articles/', '/search/', '/about/', '/methodology/',
  '/affiliate-disclosure/', '/changelog/', '/contact/', '/pricing-analysis/',
  '/clients/', '/clients/windows/', '/clients/macos/', '/clients/linux/', '/clients/mobile/', '/clients/openwrt/',
  '/protocols/', '/protocols/clash-mihomo/', '/protocols/sing-box/', '/protocols/vless-reality/', '/protocols/hysteria2/',
  '/network/', '/network/dns-ipv6/', '/network/bgp-lines/', '/network/diagnostics/',
  '/ai/', '/security/', '/troubleshoot/',
]);

const PILLAR_22_IDS = new Set([
  'ART-001', 'ART-002', 'ART-007', 'ART-009', 'ART-012', 'ART-016',
  'ART-029', 'ART-038', 'ART-046', 'ART-055', 'ART-061',
  'ART-071', 'ART-072', 'ART-101', 'ART-111', 'ART-119',
  'ART-126', 'ART-146', 'ART-154', 'ART-176', 'ART-221', 'ART-225',
]);

function loadTsModuleExport(filePath) {
  const src = fs.readFileSync(filePath, 'utf8');
  const compiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  const mod = { exports: {} };
  const fn = new Function('exports', 'module', compiled);
  fn(mod.exports, mod);
  const arrays = Object.values(mod.exports).filter((v) => Array.isArray(v));
  if (!arrays.length) throw new Error(`No exported article array in ${filePath}`);
  return arrays[0];
}

function ngrams(text, n = 12) {
  const clean = text.replace(/\s+/g, '');
  const set = new Set();
  for (let i = 0; i <= clean.length - n; i++) {
    set.add(clean.slice(i, i + n));
  }
  return set;
}

function overlapPct(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let hits = 0;
  for (const g of setA) if (setB.has(g)) hits++;
  return (hits / Math.min(setA.size, setB.size)) * 100;
}

function main() {
  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
  const providers = JSON.parse(fs.readFileSync(PROVIDERS_PATH, 'utf8'));
  const validBrandIds = new Set(providers.map((p) => p.id));
  const regById = new Map(registry.map((r) => [r.id, r]));

  const pillar1 = loadTsModuleExport(PILLAR_1_PATH);
  const pillar2 = loadTsModuleExport(PILLAR_2_PATH);
  const batchFiles = fs.existsSync(BATCHES_DIR)
    ? fs.readdirSync(BATCHES_DIR).filter((f) => /^batch-\d+\.ts$/.test(f)).sort()
    : [];

  const batchArticles = [];
  for (const bf of batchFiles) {
    const arr = loadTsModuleExport(path.join(BATCHES_DIR, bf));
    batchArticles.push({ file: bf, items: arr });
  }

  const allBatchFlat = batchArticles.flatMap((b) => b.items);
  const allArticles = [...pillar1, ...pillar2, ...allBatchFlat];

  const errors = [];
  const warnings = [];
  let yamlChecked = 0;
  let jsonChecked = 0;
  let totalFaqs = 0;
  let totalRefs = 0;

  // 1. Check 22 pillars intact
  const pIds = new Set([...pillar1, ...pillar2].map((a) => a.id));
  for (const pid of PILLAR_22_IDS) {
    if (!pIds.has(pid)) errors.push(`Missing existing pillar ${pid}`);
  }
  if (pillar1.length + pillar2.length !== 22) {
    errors.push(`Expected 22 existing pillars, got ${pillar1.length + pillar2.length}`);
  }

  // 2. Duplicate IDs / Slugs / Titles / Summaries
  const seenIds = new Set();
  const seenSlugs = new Set();
  const seenTitles = new Set();
  const seenSummaries = new Set();
  const proseNgrams = new Map();

  for (const art of allArticles) {
    if (seenIds.has(art.id)) errors.push(`Duplicate ID: ${art.id}`);
    seenIds.add(art.id);

    if (seenSlugs.has(art.slug)) errors.push(`Duplicate slug: ${art.slug}`);
    seenSlugs.add(art.slug);

    if (seenTitles.has(art.title)) errors.push(`Duplicate title: ${art.title}`);
    seenTitles.add(art.title);

    if (seenSummaries.has(art.summary)) errors.push(`Duplicate summary in ${art.id}`);
    seenSummaries.add(art.summary);

    const reg = regById.get(art.id);
    if (!reg) {
      errors.push(`${art.id} is NOT in registry.json (first-250-articles-plan.md)!`);
    } else {
      if (reg.slug !== art.slug) errors.push(`${art.id} slug mismatch: ${art.slug} !== ${reg.slug}`);
      if (reg.title !== art.title) errors.push(`${art.id} title mismatch: ${art.title} !== ${reg.title}`);
    }

    // Core-20 lock & forbidden text
    for (const bid of art.relatedBrandIds || []) {
      if (!validBrandIds.has(bid)) errors.push(`${art.id}: invalid relatedBrandId "${bid}"`);
    }

    const fullText = [
      art.title,
      art.summary,
      ...(art.sections || []).flatMap((s) => [s.heading, ...(s.paragraphs || []), ...(s.bullets || []), s.codeBlock?.code || '']),
      ...(art.faqs || []).flatMap((f) => [f.q, f.a]),
    ].join('\n');

    for (const w of FORBIDDEN_TRUST_WORDS) {
      if (fullText.includes(w)) errors.push(`${art.id}: forbidden trust term "${w}"`);
    }
    for (const b of FORBIDDEN_EXTERNAL_BRANDS) {
      if (fullText.includes(b)) errors.push(`${art.id}: forbidden external brand "${b}"`);
    }
    if (fullText.includes('光速云') && fullText.includes('AMM')) {
      if (fullText.includes('已核销成功') || fullText.includes('确认已结算成功')) {
        errors.push(`${art.id}: violates Guangsuyun AMM evidence boundary`);
      }
    }
    if (fullText.includes('pps123') && !fullText.includes('https://pps123.flashleapaff.com/#/?code=bXTk7wDp')) {
      errors.push(`${art.id}: malformed Shanyue AFF link`);
    }

    // Structural & code validation
    const isBatch = !PILLAR_22_IDS.has(art.id);
    if (!art.sections || art.sections.length < (isBatch ? 3 : 1)) {
      errors.push(`${art.id}: insufficient sections (${art.sections?.length || 0})`);
    }
    let hasCode = false;
    for (const sec of art.sections || []) {
      if (sec.codeBlock) {
        hasCode = true;
        const lang = (sec.codeBlock.lang || '').toLowerCase();
        if (lang === 'json') {
          try {
            JSON.parse(sec.codeBlock.code);
            jsonChecked++;
          } catch (err) {
            errors.push(`${art.id} JSON parse error in "${sec.codeBlock.title}": ${err.message}`);
          }
        } else if (lang === 'yaml' || lang === 'yml') {
          try {
            const parsed = parseYaml(sec.codeBlock.code);
            if (!parsed || typeof parsed !== 'object') {
              errors.push(`${art.id} YAML parsed to non-object in "${sec.codeBlock.title}"`);
            }
            yamlChecked++;
          } catch (err) {
            errors.push(`${art.id} YAML parse error in "${sec.codeBlock.title}": ${err.message}`);
          }
        }
      }
    }
    if (isBatch && !hasCode) errors.push(`${art.id}: missing codeBlock`);

    if (!art.faqs || art.faqs.length < (isBatch ? 2 : 1)) {
      errors.push(`${art.id}: insufficient FAQs (${art.faqs?.length || 0})`);
    } else {
      totalFaqs += art.faqs.length;
    }

    if (!art.references || art.references.length < (isBatch ? 2 : 1)) {
      errors.push(`${art.id}: insufficient references (${art.references?.length || 0})`);
    } else {
      totalRefs += art.references.length;
      for (const r of art.references) {
        if (!/^https:\/\/.+/.test(r.url)) errors.push(`${art.id}: invalid reference URL "${r.url}"`);
      }
    }

    if (isBatch) {
      if (!art.internalLinks || art.internalLinks.length < 2) {
        errors.push(`${art.id}: insufficient internalLinks (${art.internalLinks?.length || 0})`);
      } else {
        for (const il of art.internalLinks) {
          const ok = VALID_STATIC_ROUTES.has(il.href) ||
            /^\/atlas\/[a-z0-9-]+\/$/.test(il.href) && validBrandIds.has(il.href.split('/')[2]) ||
            /^\/articles\/[a-zA-Z0-9-]+\/$/.test(il.href) && registry.some((r) => `/articles/${r.slug}/` === il.href);
          if (!ok) errors.push(`${art.id}: broken or unknown internalLink href "${il.href}"`);
        }
      }
    }

    // Prose only n-gram check for anti-template duplication
    const proseOnly = (art.sections || [])
      .flatMap((s) => [...(s.paragraphs || []), ...(s.bullets || [])])
      .join('');
    if (isBatch && proseOnly.length < 360) errors.push(`${art.id}: prose too thin (${proseOnly.length} chars)`);
    proseNgrams.set(art.id, ngrams(proseOnly, 14));
  }

  // 3. Pairwise prose duplication scan across all articles in current set
  const ids = [...proseNgrams.keys()];
  let maxPairPct = 0;
  let maxPairNames = '';
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const pct = overlapPct(proseNgrams.get(ids[i]), proseNgrams.get(ids[j]));
      if (pct > maxPairPct) {
        maxPairPct = pct;
        maxPairNames = `${ids[i]} vs ${ids[j]}`;
      }
      if (pct >= 18.0) {
        errors.push(`High intra-site prose overlap (${pct.toFixed(1)}%): ${ids[i]} vs ${ids[j]}`);
      }
    }
  }

  // 4. Historical titles/slugs check when optional HISTORICAL_TITLES_DIR env var is provided
  const histDir = process.env.HISTORICAL_TITLES_DIR;
  const histFiles = histDir
    ? [path.join(histDir, 'znz-250.txt'), path.join(histDir, 'zj-250.txt')]
    : [];
  for (const hf of histFiles) {
    if (!fs.existsSync(hf)) continue;
    const hLines = fs.readFileSync(hf, 'utf8').split(/\r?\n/).filter(Boolean);
    for (const line of hLines) {
      const parts = line.split('|').map((s) => s.trim());
      if (parts.length >= 2) {
        const hSlug = parts[0];
        const hTitle = parts[1];
        if (seenSlugs.has(hSlug)) errors.push(`Slug collides with historical site: ${hSlug}`);
        if (seenTitles.has(hTitle)) errors.push(`Title collides with historical site: ${hTitle}`);
      }
    }
  }

  console.log(`📊 Audit Summary:`);
  console.log(`   - Pillars: ${pillar1.length + pillar2.length} (locked intact)`);
  console.log(`   - Batch files: ${batchFiles.length} (${allBatchFlat.length} articles)`);
  console.log(`   - Total live articles: ${allArticles.length} / 250`);
  console.log(`   - Syntax verified: ${yamlChecked} YAML blocks, ${jsonChecked} JSON blocks`);
  console.log(`   - Article FAQs: ${totalFaqs} | References: ${totalRefs}`);
  console.log(`   - Max intra-site 14-gram overlap: ${maxPairPct.toFixed(2)}% (${maxPairNames || 'n/a'})`);

  if (warnings.length) {
    console.warn(`⚠️ Warnings (${warnings.length}):\n` + warnings.slice(0, 10).join('\n'));
  }
  if (errors.length) {
    console.error(`❌ Article Audit FAILED (${errors.length} issues):\n` + errors.slice(0, 30).join('\n'));
    process.exit(1);
  }
  console.log(`✅ Article audit PASSED with 0 errors!`);
}

main();
