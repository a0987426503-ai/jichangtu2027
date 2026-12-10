import type { APIRoute } from 'astro';
import { SITE_ORIGIN } from '@/lib/seo';

export const GET: APIRoute = () => {
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /go/',
    'Disallow: /search/',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    'Disallow: /go/',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    'Disallow: /go/',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    'Disallow: /go/',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    'Disallow: /go/',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    'Disallow: /go/',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
