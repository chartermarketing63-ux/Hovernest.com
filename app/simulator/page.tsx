import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import { IconCheck } from '@/components/Icons';
import { SIMULATOR } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Drone Simulator — ₹999',
  description: 'The Hovernest drone simulator: learn to fly and plan drone missions on your computer. One-time price ₹999.',
};

const INCLUDED = [
  'One-time payment, no subscription',
  'Runs on your own computer',
  'Built by the team behind HATZE D1',
  'Updates as new features are added',
];

function isEmbed(url: string) {
  return /youtube\.com|youtu\.be|vimeo\.com|loom\.com/.test(url);
}

export default function SimulatorPage() {
  const live = Boolean(SIMULATOR.buyUrl);
  const cta = live
    ? { href: SIMULATOR.buyUrl, label: `Buy now — ${SIMULATOR.price}`, external: true }
    : { href: '/partner?type=Simulator', label: 'Get early access', external: false };
  const Cta = ({ className }: { className: string }) =>
    cta.external
      ? <a href={cta.href} target="_blank" rel="noopener" className={className}>{cta.label}</a>
      : <Link href={cta.href} className={className}>{cta.label}</Link>;

  return (
    <>
      <section className="ihero sim-hero" data-nav-dark>
        <div className="ihero-bg" aria-hidden />
        <div className="wrap ihero-grid">
          <div className="ihero-copy">
            <p className="eyebrow eyebrow--light">Hovernest simulator{live ? '' : ' · Coming soon'}</p>
            <SplitText as="h1" className="mega mega--xl mega--light">Fly it first.<br /><span className="grad">On your screen.</span></SplitText>
            <p className="hero-sub ihero-lead">The Hovernest drone simulator lets you learn to fly and plan drone missions on your computer, before you touch real hardware.</p>
            <div className="btn-row">
              <Cta className="btn btn--light btn--lg" />
              <a href="#pricing" className="btn btn--ghost-light">See pricing</a>
            </div>
          </div>
          <div className="ihero-media">
            <div className="sim-preview">
              {SIMULATOR.video ? (
                isEmbed(SIMULATOR.video)
                  ? <iframe src={SIMULATOR.video} title="Simulator preview" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                  : <video src={SIMULATOR.video} controls playsInline preload="metadata" />
              ) : (
                <div className="sim-preview-empty">
                  <span className="sim-preview-k">Simulator preview</span>
                  <span>Coming soon</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark enroll" id="pricing">
        <div className="wrap enroll-grid">
          <Reveal>
            <p className="eyebrow eyebrow--light">Pricing</p>
            <SplitText as="h2" className="mega mega--light">One price. {SIMULATOR.price}.</SplitText>
            <ul className="checks">
              {INCLUDED.map((i) => <li key={i}><IconCheck /> {i}</li>)}
            </ul>
          </Reveal>
          <Reveal className="enroll-card" delay={120}>
            <span className="enroll-price">{SIMULATOR.price}</span>
            <span className="enroll-sub">One-time payment · {SIMULATOR.name}</span>
            <Cta className="btn btn--primary btn--block btn--lg" />
            <p className="enroll-fine">
              {live ? 'Opens the secure payment page.' : 'Not on sale yet. Leave your details and we will email you when it launches.'}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
