#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const PLAN_PATH = path.join(ROOT, 'planning', 'first-250-articles-plan.md');
const OUT_PATH = path.join(ROOT, 'src', 'data', 'articles', 'registry.json');

const PUBLISHED_IDS = new Set(
  Array.from({ length: 250 }, (_, i) => `ART-${String(i + 1).padStart(3, '0')}`)
);

function mapClusterInfo(num) {
  if (num <= 28) return { clusterId: 'C1', clusterName: '核心20家选型与资费模型', hubPath: '/pricing-analysis/' };
  if (num <= 70) return { clusterId: 'C2', clusterName: '桌面与移动客户端进阶工程', hubPath: '/clients/' };
  if (num <= 100) return { clusterId: 'C3', clusterName: '软路由与HomeLab组网拓扑', hubPath: '/clients/openwrt/' };
  if (num <= 145) return { clusterId: 'C4', clusterName: '代理内核、二进制规则与前沿协议', hubPath: '/protocols/' };
  if (num <= 175) return { clusterId: 'C5', clusterName: 'DNS、BGP线路诊断与路由真实性', hubPath: '/network/' };
  if (num <= 220) return { clusterId: 'C6', clusterName: '2027 AI工作流、研发链与安全审计', hubPath: '/ai/' };
  return { clusterId: 'C7', clusterName: '报错代码树、排障实验室与图解百科', hubPath: '/troubleshoot/' };
}

function main() {
  const md = fs.readFileSync(PLAN_PATH, 'utf8');
  const lines = md.split(/\r?\n/);
  const items = [];
  const rowRe = /^\|\s*(ART-\d{3})\s*\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*`(DIAG-\d{2})`\s*\|/;

  for (const line of lines) {
    const m = line.match(rowRe);
    if (!m) continue;
    const id = m[1];
    const num = Number(id.replace('ART-', ''));
    const cluster = mapClusterInfo(num);
    items.push({
      id,
      slug: m[2].trim(),
      title: m[3].trim(),
      searchIntent: m[4].trim(),
      primaryKeyword: m[5].trim(),
      diagramId: m[6].trim(),
      clusterId: cluster.clusterId,
      clusterName: cluster.clusterName,
      hubPath: cluster.hubPath,
      published: PUBLISHED_IDS.has(id),
    });
  }

  if (items.length !== 250) {
    throw new Error(`Expected 250 articles parsed from plan, got ${items.length}`);
  }

  const slugSet = new Set(items.map((x) => x.slug));
  if (slugSet.size !== 250) {
    throw new Error('Duplicate slugs found in parsed 250 articles');
  }

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(items, null, 2) + '\n', 'utf8');
  console.log(`✅ Parsed ${items.length} unique articles (${items.filter((x) => x.published).length} published pillars) into registry.json.`);
}

main();
