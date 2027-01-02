import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// Listed in robots.txt and submitted in Google Search Console as https://hovernest.com/sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, MetadataRoute.Sitemap[number]['changeFrequency'], number][] = [
    ['/', 'weekly', 1],
    ['/internship', 'weekly', 0.9],
    ['/simulator', 'monthly', 0.9],
    ['/careers', 'weekly', 0.8],
    ['/technology', 'monthly', 0.8],
    ['/company', 'monthly', 0.7],
    ['/partner', 'monthly', 0.7],
    ['/journal/ai-flight-controllers', 'yearly', 0.6],
    ['/privacy', 'yearly', 0.2],
    ['/terms', 'yearly', 0.2],
    ['/cookies', 'yearly', 0.2],
  ];
  return pages.map(([path, changeFrequency, priority]) => ({
    url: `${SITE.url}${path === '/' ? '' : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
