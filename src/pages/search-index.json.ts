import type { APIRoute } from 'astro';
import { getCoreProviders } from '@/lib/core-guard';
import { getPublishedArticles } from '@/lib/articles';
import { getAllFaqs } from '@/lib/faqs';

export const GET: APIRoute = () => {
  const providers = getCoreProviders().map((p) => ({
    type: '品牌',
    title: `#${p.rankReference} ${p.name}（${p.lineTypeRaw} · ${p.protocolsRaw}）`,
    desc: `${p.plansSummary}${p.discountCode ? ` | 优惠码: ${p.discountCode}` : ''}`,
    url: `/atlas/${p.id}/`,
  }));

  const articles = getPublishedArticles().map((a) => ({
    type: '长文',
    title: a.title,
    desc: `${a.primaryKeyword} · ${a.summary}`,
    url: `/articles/${a.slug}/`,
  }));

  const faqs = getAllFaqs().slice(0, 120).map((f) => ({
    type: 'FAQ',
    title: f.question,
    desc: f.answer,
    url: `/faq/`,
  }));

  return new Response(JSON.stringify([...providers, ...articles, ...faqs]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
