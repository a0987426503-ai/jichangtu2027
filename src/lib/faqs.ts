import rawFaqs from '@/data/faqs/faqs.json';

export interface FaqItem {
  id: string;
  clusterId: string;
  clusterName: string;
  question: string;
  answer: string;
  relatedPath: string;
}

const FAQS = rawFaqs as FaqItem[];

export function getAllFaqs(): FaqItem[] {
  return FAQS;
}

export function getFaqClusters(): Array<{ id: string; name: string; count: number }> {
  const map = new Map<string, { id: string; name: string; count: number }>();
  for (const f of FAQS) {
    const existing = map.get(f.clusterId);
    if (existing) existing.count += 1;
    else map.set(f.clusterId, { id: f.clusterId, name: f.clusterName, count: 1 });
  }
  return Array.from(map.values()).sort((a, b) => a.id.localeCompare(b.id));
}
