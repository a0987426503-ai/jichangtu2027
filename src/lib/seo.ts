import { SITE_NAME } from '@/lib/nav';

export const SITE_ORIGIN = (
  (typeof process !== 'undefined' && process.env?.SITE_ORIGIN) ||
  import.meta.env.SITE ||
  'https://jichangtu2027.top'
).replace(/\/+$/, '');

export const INDEXNOW_KEY =
  (typeof process !== 'undefined' && process.env?.INDEXNOW_KEY?.trim()) ||
  'b9a6bcfc9a82bd6a12ec55663ca7dd70';

export function buildCanonical(pathname: string): string {
  if (!pathname || pathname === '/') return `${SITE_ORIGIN}/`;
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return clean.endsWith('/') ? `${SITE_ORIGIN}${clean}` : `${SITE_ORIGIN}${clean}/`;
}

export function getSiteVerifications() {
  return {
    google: (typeof process !== 'undefined' && process.env?.GOOGLE_SITE_VERIFICATION?.trim()) || '',
    bing: (typeof process !== 'undefined' && process.env?.BING_SITE_VERIFICATION?.trim()) || '',
  };
}

export function buildBaseGraph(): Record<string, unknown>[] {
  return [
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/assets/logo-jichangtu.svg`,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_ORIGIN}/search/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonical(item.path),
    })),
  };
}

export function buildFaqSchema(
  items: Array<{ q: string; a: string }>
): Record<string, unknown> | null {
  if (!items.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
