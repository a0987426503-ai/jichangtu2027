import registryRaw from '@/data/articles/registry.json';
import { PILLAR_PART_1, type PillarArticle } from '@/data/articles/pillars-part1';
import { PILLAR_PART_2 } from '@/data/articles/pillars-part2';
import { ALL_BATCH_ARTICLES } from '@/data/articles/batches';

export interface ArticleRegistryItem {
  id: string;
  slug: string;
  title: string;
  searchIntent: string;
  primaryKeyword: string;
  diagramId: string;
  clusterId: string;
  clusterName: string;
  hubPath: string;
  published: boolean;
}

const ALL_PILLARS: PillarArticle[] = [...PILLAR_PART_1, ...PILLAR_PART_2, ...ALL_BATCH_ARTICLES];
const PILLAR_BY_SLUG = new Map(ALL_PILLARS.map((a) => [a.slug, a]));

export function getArticleRegistry(): ArticleRegistryItem[] {
  return registryRaw as ArticleRegistryItem[];
}

export function getPublishedArticles(): PillarArticle[] {
  return ALL_PILLARS;
}

export function getPublishedArticleBySlug(slug: string): PillarArticle | undefined {
  return PILLAR_BY_SLUG.get(slug);
}

export function getPublishedArticlesByCluster(clusterId: string): PillarArticle[] {
  return ALL_PILLARS.filter((a) => a.clusterId === clusterId);
}

export function getPublishedArticlesByHub(hubPath: string): PillarArticle[] {
  return ALL_PILLARS.filter((a) => a.hubPath === hubPath || a.hubPath.startsWith(hubPath));
}
