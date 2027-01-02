import type { Metadata } from 'next';
export const metadata: Metadata = { alternates: { canonical: '/' } };
import Link from 'next/link';
import HatzeShowcase from '@/components/HatzeShowcase';
import Kinetic from '@/components/Kinetic';
import PinnedStories from '@/components/PinnedStories';
import LogoStrip from '@/components/LogoStrip';
import HowItWorks from '@/components/HowItWorks';
import WhyDiamonds from '@/components/WhyDiamonds';
import Reveal from '@/components/Reveal';
import { USE_CASES } from '@/lib/content';
import SplitText from '@/components/SplitText';
import VideoHero from '@/components/VideoHero';

export default function Home() {
  return (
    <>
      <VideoHero />
      <HatzeShowcase />

      <div className="arch" aria-hidden />
      <Kinetic
        lines={[
          ['Delivery', 'that', { img: '/hatze/city.webp', alt: '' }],
          ['reaches', 'every'],
          [{ img: '/hatze/capsule.webp', alt: '' }, 'corner', 'of'],
          ['India.'],
        ]}
      />


      <PinnedStories eyebrow="One architecture. Every frontier." stories={USE_CASES} />

      <LogoStrip />

      <HowItWorks />

      <section className="band">
        <div className="band-glow" aria-hidden />
        <div className="wrap band-inner">
          <Reveal><SplitText as="h2" className="mega mega--xl mega--light">Hours become<br />minutes.</SplitText></Reveal>
          <Reveal className="band-foot" delay={100}>
            <p className="body-l body--light">A clinic that waits half a day for a road courier could get its parcel by air. That is what we are building HATZE D1 for.</p>
            <Link href="/partner" className="btn btn--light">Partner with Us</Link>
          </Reveal>
        </div>
      </section>

      <WhyDiamonds />

      <section className="section section--white goal">
        <div className="wrap goal-grid">
          <Reveal><span className="goal-year">2030</span></Reveal>
          <Reveal className="goal-copy" delay={120}>
            <SplitText as="h2" className="mega">India&apos;s largest drone delivery partner.</SplitText>
            <p className="body-m">That is the goal. Start with a pilot programme: integrate it into your operations, evaluate the outcomes, and scale with confidence. Our team confirms a deployment timeline within five days.</p>
            <div className="btn-row">
              <Link href="/partner" className="btn btn--primary">Request a consultation</Link>
              <Link href="/technology" className="btn btn--ghost">See the technology</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
