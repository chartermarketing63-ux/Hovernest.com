import Reveal from './Reveal';
import SplitText from './SplitText';
import { HATZE, HERO_SPECS } from '@/lib/content';

/** HATZE D1 stills from the film: the drone, then the delivery capsule. */
export default function HatzeShowcase() {
  return (
    <section className="showcase" data-nav-dark aria-label="HATZE D1">
      <div className="wrap showcase-head">
        <Reveal><p className="eyebrow eyebrow--light">{HATZE.name} · {HATZE.version}</p></Reveal>
        <SplitText as="h2" className="mega mega--xl mega--light">Meet HATZE D1.</SplitText>
        <Reveal delay={100}><p className="body-l body--light">Our own winged delivery drone. It rises vertically, cruises on a wing, and lowers your parcel on a cable, so it never has to land.</p></Reveal>
      </div>
      <Reveal className="wrap showcase-hero">
        <img src="/hatze/studio-hd.webp" alt="HATZE D1 concept render with its delivery capsule" loading="lazy" />
      </Reveal>
      <div className="wrap">
        <ul className="specs specs--hero">
          {HERO_SPECS.map((s) => <li key={s.l}><b>{s.v}<small>{s.u}</small></b><span>{s.l}</span></li>)}
        </ul>
      </div>
      <div className="wrap showcase-pair">
        <Reveal as="figure" className="showcase-card">
          <img src="/hatze/cruise.webp" alt="HATZE D1 in forward flight over a city" loading="lazy" />
          <figcaption><b>Cruise efficiently.</b> Four lift rotors for take-off, a rear pusher and a long wing for the trip.</figcaption>
        </Reveal>
        <Reveal as="figure" className="showcase-card" delay={100}>
          <img src="/hatze/pod-exploded.webp" alt="Exploded view of the HATZE D1 delivery capsule" loading="lazy" />
          <figcaption><b>The delivery capsule.</b> A sealed pod lowered on a cable. It opens at the hub box and lifts away. Designed for 3 kg.</figcaption>
        </Reveal>
      </div>
      <p className="wrap showcase-note">{HATZE.note}</p>
    </section>
  );
}
