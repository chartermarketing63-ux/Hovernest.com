import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Link from 'next/link';
import { ARTICLE } from '@/lib/content';
import { pageMeta, breadcrumb, abs, ORG_REF } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMeta({ title: ARTICLE.title, description: ARTICLE.dek, path: '/journal/ai-flight-controllers', image: ARTICLE.image }),
  openGraph: {
    type: 'article',
    title: ARTICLE.title,
    description: ARTICLE.dek,
    url: '/journal/ai-flight-controllers',
    images: [{ url: ARTICLE.image }],
    publishedTime: '2025-03-12',
    authors: [ARTICLE.author],
  },
};

const ARTICLE_LD = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: ARTICLE.title,
  description: ARTICLE.dek,
  image: abs(ARTICLE.image),
  datePublished: '2025-03-12',
  author: { '@type': 'Person', name: ARTICLE.author, jobTitle: ARTICLE.authorRole },
  publisher: ORG_REF,
  mainEntityOfPage: abs('/journal/ai-flight-controllers'),
  keywords: 'AI, NeuroFC, flight control, drones',
};

export default function Article() {
  return (
    <article className="article">
      <JsonLd data={[ARTICLE_LD, breadcrumb([[ARTICLE.title, '/journal/ai-flight-controllers']])]} />
      <header className="phero">
        <div className="wrap article-head">
          <p className="eyebrow"><Link href="/journal/ai-flight-controllers">Journal</Link> · {ARTICLE.category}</p>
          <h1 className="mega mega--xl">{ARTICLE.title}</h1>
          <p className="body-l">{ARTICLE.dek}</p>
          <p className="article-by">{ARTICLE.author}, {ARTICLE.authorRole} · {ARTICLE.date} · {ARTICLE.read}</p>
        </div>
      </header>
      <div className="article-hero wrap"><img src={ARTICLE.image} alt="NeuroFC flight controller" /></div>
      <div className="wrap article-body">
        {ARTICLE.body.map((b, i) =>
          'h' in b ? <h2 key={i}>{b.h}</h2> : 'q' in b ? <blockquote key={i}>{b.q}</blockquote> : <p key={i}>{b.p}</p>,
        )}
        <div className="article-tags"><span>AI</span><span>NeuroFC</span><span>Flight Control</span></div>
        <Link href="/technology" className="btn btn--primary">Explore NeuroFC</Link>
      </div>
    </article>
  );
}
