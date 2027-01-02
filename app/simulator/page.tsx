import type { Metadata } from 'next';
import { pageMeta, breadcrumb, abs, ORG_REF } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import { IconCheck } from '@/components/Icons';
import { SIMULATOR } from '@/lib/site';
import { AEROSIM } from '@/lib/content';
import DownloadForm from './DownloadForm';
import SimScreen from './SimScreen';
import SimInside from './SimInside';

export const metadata: Metadata = pageMeta({
  title: 'Hovernest AeroSim: free RC flight simulator for Windows',
  description: 'Learn to fly RC drones and aeroplanes on your PC. 11 aircraft, guided lessons, scored missions, real flight physics and FlySky FS-SM600 support. Free download.',
  path: '/simulator',
  absoluteTitle: true,
});

function isEmbed(url: string) {
  return /youtube\.com|youtu\.be|vimeo\.com|loom\.com/.test(url);
}

const SIM_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Hovernest AeroSim',
  description: AEROSIM.intro,
  applicationCategory: 'GameApplication',
  applicationSubCategory: 'Flight simulator',
  operatingSystem: 'Windows 11 (64-bit)',
  url: abs('/simulator'),
  image: abs('/hatze/studio.jpg'),
  publisher: ORG_REF,
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
  featureList: AEROSIM.features.flatMap((f) => f.items),
};

export default function SimulatorPage() {
  return (
    <>
      <JsonLd data={[SIM_LD, breadcrumb([['AeroSim simulator', '/simulator']])]} />
      <section className="ihero sim-hero" data-nav-dark>
        <div className="ihero-bg" aria-hidden />
        <div className="wrap ihero-grid">
          <div className="ihero-copy">
            <p className="eyebrow eyebrow--light">Hovernest AeroSim · Free for Windows 11</p>
            <SplitText as="h1" className="mega mega--xl mega--light">Fly virtually.<br /><span className="grad">Master reality.</span></SplitText>
            <p className="hero-sub ihero-lead">{AEROSIM.lead}</p>
            <div className="btn-row">
              <a href="#download" className="btn btn--light btn--lg">Download free</a>
              <a href="#features" className="btn btn--ghost-light">See features</a>
            </div>
          </div>
          <div className="ihero-media">
            <div className="sim-preview">
              {SIMULATOR.video ? (
                isEmbed(SIMULATOR.video)
                  ? <iframe src={SIMULATOR.video} title="AeroSim preview" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                  : <video src={SIMULATOR.video} controls playsInline preload="metadata" />
              ) : (
                <SimScreen />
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

      <section className="section section--dark sim-inside-sec" id="inside" data-nav-dark>
        <div className="wrap">
          <Reveal className="sec-head sec-head--split">
            <div>
              <p className="eyebrow eyebrow--light">Inside AeroSim</p>
              <SplitText as="h2" className="mega mega--light">Pick it. Set it.<br />Fly it.</SplitText>
            </div>
            <p className="body-m body--light sim-inside-lead">Choose an aircraft in the hangar, set the flight mode, camera and weather, follow the lessons, then tune the build. Tap through it below.</p>
          </Reveal>
          <Reveal><SimInside /></Reveal>
        </div>
      </section>

      <section className="section section--white" id="features">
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

      <section className="section section--dark enroll" id="download">
        <div className="wrap enroll-grid">
          <Reveal>
            <p className="eyebrow eyebrow--light">Download</p>
            <SplitText as="h2" className="mega mega--light">Free.<br />Just tell us who you are.</SplitText>
            <ul className="checks">
              {AEROSIM.included.map((i) => <li key={i}><IconCheck /> {i}</li>)}
            </ul>
            <p className="sim-spec"><b>Tested on</b> {AEROSIM.tested}</p>
            <p className="sim-spec">{AEROSIM.fine}</p>
          </Reveal>
          <Reveal delay={120}><DownloadForm /></Reveal>
        </div>
      </section>
    </>
  );
}
