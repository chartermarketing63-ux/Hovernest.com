import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const DEFAULT_OG = '/hatze/studio.jpg';

/** Per-page metadata with a canonical URL and matching Open Graph / X cards. */
export function pageMeta(o: { title: string; description: string; path: string; image?: string; absoluteTitle?: boolean }): Metadata {
  const image = o.image || DEFAULT_OG;
  const full = o.absoluteTitle ? o.title : `${o.title} · ${SITE.name}`;
  return {
    title: o.absoluteTitle ? { absolute: o.title } : o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      title: full,
      description: o.description,
      url: o.path,
      siteName: SITE.name,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: image }],
    },
    twitter: { card: 'summary_large_image', title: full, description: o.description, images: [image], site: '@Hovernest_com' },
  };
}

export const abs = (p: string) => (p.startsWith('http') ? p : `${SITE.url}${p}`);

export const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Jaya Plaza, 25/10, 60 Feet Road, SivaSakthi Nagar, Annanur, Cholambedu',
  addressLocality: 'Chennai',
  addressRegion: 'Tamil Nadu',
  postalCode: '600062',
  addressCountry: 'IN',
};

export const ORG_REF = { '@type': 'Organization', name: SITE.legalName, sameAs: SITE.url, logo: abs('/icon.png') };

/** Home › Page breadcrumb for search results. */
export function breadcrumb(items: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...items].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}
