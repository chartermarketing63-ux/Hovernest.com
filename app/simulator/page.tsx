import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import { IconCheck } from '@/components/Icons';
import { SIMULATOR } from '@/lib/site';
import { AEROSIM } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Hovernest AeroSim: RC flight simulator for Windows — ₹999',
  description: 'Learn to fly RC drones and aeroplanes on your PC. 11 aircraft, guided lessons, scored missions, real flight physics and FlySky FS-SM600 support. ₹999, one time.',
};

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
            <p className="eyebrow eyebrow--light">Hovernest AeroSim · Windows 11{live ? '' : ' · Coming soon'}</p>
            <SplitText as="h1" className="mega mega--xl mega--light">Fly virtually.<br /><span className="grad">Master reality.</span></SplitText>
            <p className="hero-sub ihero-lead">{AEROSIM.lead}</p>
            <div className="btn-row">
              <Cta className="btn btn--light btn--lg" />
              <a href="#pricing" className="btn btn--ghost-light">{SIMULATOR.price} · See pricing</a>
            </div>
          </div>
          <div className="ihero-media">
            <div className="sim-preview">
              {SIMULATOR.video ? (
                isEmbed(SIMULATOR.video)
                  ? <iframe src={SIMULATOR.video} title="AeroSim preview" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                  : <video src={SIMULATOR.video} controls playsInline preload="metadata" />
              ) : (
                <div className="sim-preview-empty">
                  <span className="sim-preview-k">AeroSim preview</span>
                  <span>Coming soon</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">What it is</p>
            <SplitText as="h2" className="mega">Crash for free.<br />Then fly for real.</SplitText>
            <p className="body-l">{AEROSIM.intro}</p>
          </Reveal>
          <div className="cards3">
            {AEROSIM.fleet.map((f, i) => (
              <Reveal key={f.t} className="card sim-fleet" delay={i * 80}>
                <span className="sim-fleet-n">{f.n}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </Reveal>
            ))}
          </div>
          <p className="sim-fleet-total">11 aircraft to fly.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Features</p>
            <SplitText as="h2" className="mega">Everything you need<br />to learn to fly.</SplitText>
          </Reveal>
          <div className="cards4">
            {AEROSIM.features.map((f, i) => (
              <Reveal key={f.t} className="card sim-feat" delay={i * 70}>
                <span className="card-n">0{i + 1}</span>
                <h3>{f.t}</h3>
                <ul>{f.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark enroll" id="pricing">
        <div className="wrap enroll-grid">
          <Reveal>
            <p className="eyebrow eyebrow--light">Pricing</p>
            <SplitText as="h2" className="mega mega--light">One price. {SIMULATOR.price}.</SplitText>
            <ul className="checks">
              {AEROSIM.included.map((i) => <li key={i}><IconCheck /> {i}</li>)}
            </ul>
            <p className="sim-spec"><b>Tested on</b> {AEROSIM.tested}</p>
          </Reveal>
          <Reveal className="enroll-card" delay={120}>
            <span className="enroll-price">{SIMULATOR.price}</span>
            <span className="enroll-sub">One-time payment · {SIMULATOR.name}</span>
            <Cta className="btn btn--primary btn--block btn--lg" />
            <p className="enroll-fine">
              {live ? 'Opens the secure payment page.' : 'Not on sale yet. Leave your details and we will email you when it launches.'}
            </p>
            <p className="enroll-fine">{AEROSIM.fine}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
