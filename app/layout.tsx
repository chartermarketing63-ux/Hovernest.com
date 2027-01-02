import type { Metadata, Viewport } from 'next';
import { Inter, Anton } from 'next/font/google';
import Analytics from '@/components/Analytics';
import Nav from '@/components/Nav';
import UiChrome from '@/components/UiChrome';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/site';
import { POSTAL_ADDRESS } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import './globals.css';

const SITE_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/icon.png`,
    image: `${SITE.url}/hatze/studio.jpg`,
    description: "Hovernest builds AI-native VTOL drone platforms for medical logistics, agriculture and inspection in Chennai, India.",
    email: SITE.email,
    foundingLocation: 'Chennai, India',
    address: POSTAL_ADDRESS,
    areaServed: 'IN',
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: SITE.email, areaServed: 'IN', availableLanguage: ['English', 'Tamil', 'Hindi'] }],
    knowsAbout: ['Drone delivery', 'VTOL drones', 'Medical logistics drones', 'Agricultural drones', 'Drone inspection', 'Flight controllers', 'UAV engineering'],
    sameAs: SITE.socials.map((s) => s.href),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.url}/#organization` },
  },
];

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const display = Anton({ subsets: ['latin'], weight: '400', variable: '--font-mega', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://hovernest.com'),
  title: { default: 'Hovernest — Drone delivery, built for India', template: '%s · Hovernest' },
  description: "Hovernest builds AI-native VTOL drone platforms for medical logistics, agriculture and inspection. Built in Chennai. Our goal: India's largest drone delivery partner by 2030.",
  applicationName: 'Hovernest',
  keywords: ['Hovernest', 'drone delivery India', 'drone company Chennai', 'VTOL drone', 'medical drone delivery', 'agriculture drone', 'drone internship', 'RC flight simulator', 'drone jobs Chennai'],
  authors: [{ name: 'Hovernest Private Limited', url: 'https://hovernest.com' }],
  creator: 'Hovernest Private Limited',
  publisher: 'Hovernest Private Limited',
  category: 'technology',
  icons: { icon: '/icon.png', apple: '/apple-touch-icon.png' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  // Google Search Console "HTML tag" method: paste the content="…" value into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  openGraph: {
    title: 'Hovernest — Drone delivery, built for India',
    description: "Our goal is to become India's largest drone delivery partner by 2030.",
    url: '/',
    siteName: 'Hovernest',
    locale: 'en_IN',
    images: [{ url: '/hatze/studio.jpg', alt: 'HATZE D1 delivery drone by Hovernest' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', site: '@Hovernest_com', title: 'Hovernest — Drone delivery, built for India', description: "Our goal is to become India's largest drone delivery partner by 2030.", images: ['/hatze/studio.jpg'] },
};

export const viewport: Viewport = { themeColor: '#14130f' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${display.variable}`}>
      <body>
        <JsonLd data={SITE_LD} />
        <UiChrome />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
