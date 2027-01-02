import type { Metadata } from 'next';
import Image from 'next/image';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pageMeta, breadcrumb, abs, ORG_REF } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import { SIMULATOR } from '@/lib/site';
import { AEROSIM } from '@/lib/content';
import DownloadForm from './DownloadForm';
import SimScreen from './SimScreen';
import SimInside from './SimInside';

export const metadata: Metadata = pageMeta({
  title: 'Hovernest AeroSim: free RC flight simulator for Windows',
  description: 'Learn to fly RC drones and aeroplanes on your PC. 10 aircraft, guided lessons, scored missions, real flight physics and FlySky FS-SM600 support. Free download.',
  path: '/simulator',
  image: '/aerosim/share.jpg',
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
  image: abs(SIMULATOR.shots[0]?.src || '/aerosim/camera-drone-nest.webp'),
  publisher: ORG_REF,
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
  featureList: AEROSIM.features.flatMap((f) => f.items),
};

const FACTS = [
  ['10', 'aircraft'],
  ['5', 'guided lessons'],
  ['5', 'scored missions'],
  ['6', 'weather settings'],
];

// The AeroSim film: a 1080p file for large screens and a 720p file for phones, in public/video/.
const FILM_1080 = '/video/aerosim-1080.mp4';
const FILM_720 = '/video/aerosim-720.mp4';
const FILM_POSTER = '/video/aerosim-poster.webp';

export default function SimulatorPage() {
  const hasLocalFilm = existsSync(join(process.cwd(), 'public', FILM_720));
  const film = SIMULATOR.video || (hasLocalFilm ? FILM_720 : '');
  // With a film in the top frame every screenshot goes to the gallery; otherwise the first one leads.
  const [hero, ...rest] = SIMULATOR.shots;
  const gallery = film ? SIMULATOR.shots : rest;
  return (
    <>
      <JsonLd data={[SIM_LD, breadcrumb([['AeroSim simulator', '/simulator']])]} />

      {/* 1 · Opening: one sentence, one action, one picture */}
      <section className="sx-hero" data-nav-dark>
        <div className="wrap sx-hero-copy">
          <p className="sx-kicker">Hovernest AeroSim · Free for Windows 11</p>
          <SplitText as="h1" className="sx-title">Learn to fly<br />before you fly.</SplitText>
          <p className="sx-lead">{AEROSIM.lead}</p>
          <div className="sx-actions">
            <a href="#download" className="btn btn--light btn--lg">Download free</a>
            <a href="#inside" className="sx-link sx-link--light">Look inside</a>
          </div>
        </div>
        <div className="wrap">
          <Reveal className="sx-frame">
            {film ? (
              isEmbed(film)
                ? <iframe src={film} title="Hovernest AeroSim film" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                : (
                  <video autoPlay muted loop playsInline controls preload="metadata" poster={hasLocalFilm ? FILM_POSTER : hero?.src} aria-label="Hovernest AeroSim film: aircraft flying over the AeroSim airfield">
                    {hasLocalFilm && <source src={FILM_1080} type="video/mp4" media="(min-width: 1100px)" />}
                    <source src={film} type="video/mp4" />
                  </video>
                )
            ) : hero ? (
              <Image src={hero.src} alt={hero.alt} fill priority sizes="(max-width: 1360px) 100vw, 1360px" />
            ) : (
              <SimScreen />
            )}
          </Reveal>
        </div>
      </section>

      {/* 2 · What it is, in one statement and four facts */}
      <section className="sx-section sx-cream">
        <div className="wrap sx-statement">
          <Reveal>
            <p className="sx-big">Real flight physics on your PC. Crash as often as you like, press reset and fly again.</p>
          </Reveal>
          <Reveal delay={100}>
            <p className="sx-body">{AEROSIM.intro}</p>
          </Reveal>
        </div>
        <div className="wrap">
          <dl className="sx-facts">
            {FACTS.map(([n, l], i) => (
              <Reveal key={l} className="sx-fact" delay={i * 60}>
                <dt>{n}</dt>
                <dd>{l}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 3 · Gallery of real screens (only when screenshots are supplied) */}
      {gallery.length > 0 && (
        <section className="sx-section sx-white" aria-label="AeroSim screens">
          <div className="wrap">
            <Reveal><h2 className="sx-h2">See it for yourself.</h2></Reveal>
          </div>
          <div className="sx-gallery" tabIndex={0} aria-label="Screenshots, scroll sideways">
            {gallery.map((g, i) => (
              <figure key={g.src} className={`sx-shot${i % 2 === 0 ? ' sx-shot--wide' : ''}`}>
                <div className="sx-shot-img">
                  <Image src={g.src} alt={g.alt} fill sizes="(max-width: 700px) 86vw, 60vw" />
                </div>
                {g.caption && <figcaption>{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* 4 · The hangar, as a quiet list */}
      <section className="sx-section sx-white">
        <div className="wrap sx-split">
          <Reveal className="sx-split-head">
            <h2 className="sx-h2">Ten aircraft.{" "}<br />One hangar.</h2>
          </Reveal>
          <ul className="sx-list">
            {AEROSIM.fleet.map((f, i) => (
              <Reveal key={f.t} as="li" className="sx-row" delay={i * 80}>
                <span className="sx-row-n">{f.n}</span>
                <span className="sx-row-t">{f.t}</span>
                <span className="sx-row-d">{f.d}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · Interactive tour */}
      <section className="sx-section sx-dark" id="inside" data-nav-dark>
        <div className="wrap">
          <Reveal className="sx-center">
            <h2 className="sx-h2 sx-h2--light">Pick it. Set it. Fly it.</h2>
            <p className="sx-body sx-body--light">Tap through the hangar, the flight settings, the lessons and the tuning bench.</p>
          </Reveal>
          <Reveal><SimInside /></Reveal>
        </div>
      </section>

      {/* 6 · Features, two quiet columns */}
      <section className="sx-section sx-cream" id="features">
        <div className="wrap sx-split">
          <Reveal className="sx-split-head">
            <h2 className="sx-h2">Everything you need{" "}<br />to learn to fly.</h2>
          </Reveal>
          <div className="sx-feats">
            {AEROSIM.features.map((f, i) => (
              <Reveal key={f.t} className="sx-feat" delay={i * 60}>
                <h3>{f.t}</h3>
                <ul>{f.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · Download */}
      <section className="sx-section sx-dark" id="download" data-nav-dark>
        <div className="wrap sx-dl">
          <Reveal className="sx-dl-copy">
            <h2 className="sx-h2 sx-h2--light">Free. Just tell us who you are.</h2>
            <ul className="sx-included">
              {AEROSIM.included.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <p className="sx-fine"><b>Tested on</b> {AEROSIM.tested}</p>
            <p className="sx-fine">{AEROSIM.fine}</p>
          </Reveal>
          <Reveal delay={120} className="sx-dl-form"><DownloadForm /></Reveal>
        </div>
      </section>
    </>
  );
}
