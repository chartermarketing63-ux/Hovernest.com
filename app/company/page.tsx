import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import LogoStrip from '@/components/LogoStrip';
import { COMMITMENTS, GALLERY, TEAM } from '@/lib/content';
import { SITE } from '@/lib/site';

const LINKEDIN = SITE.socials.find((s) => s.label === 'LinkedIn')?.href ?? 'https://www.linkedin.com/company/hovernest/';
import SplitText from '@/components/SplitText';

export const metadata: Metadata = {
  title: 'Company',
  description: "Hovernest Private Limited builds AI-native VTOL drone platforms in Chennai. Our goal: India's largest drone delivery partner by 2030.",
};

export default function CompanyPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <p className="eyebrow">About Hovernest</p>
          <SplitText as="h1" className="mega mega--xxl">Autonomous drone<br />innovation.</SplitText>
          <p className="body-l">We build next-generation autonomous aerial systems, designed for real-world reliability. Built in India, engineered for global deployment.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap vision">
          <Reveal><p className="eyebrow">Our vision</p></Reveal>
          <Reveal delay={80}>
            <p className="statement">Drone delivery, within reach of every community in India. <span className="muted">Our goal is to become India&apos;s largest drone delivery partner by 2030, and to bring the science behind it along for the ride, so more people understand how autonomous flight actually works.</span></p>
            <p className="signoff">— Brighten Samuel &amp; the Hovernest team</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">The mission</p><SplitText as="h2" className="mega">Three commitments<br />behind every flight.</SplitText></Reveal>
          <div className="cards3">
            {COMMITMENTS.map((c, i) => (
              <Reveal key={c.title} className="card-img" delay={i * 80}>
                <div className="card-img-media"><img src={c.image} alt="" loading="lazy" /></div>
                <h3 className="mega mega--sm">{c.title}</h3>
                <p className="body-s">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">Leadership</p><SplitText as="h2" className="mega">The people behind<br />the platform.</SplitText></Reveal>
          <div className="team">
            {TEAM.map((t, i) => (
              <Reveal key={t.name} className="person" delay={i * 80}>
                <span className="person-avatar" aria-hidden>{t.initials}</span>
                <h3>{t.name}</h3>
                <p className="person-role">{t.role}</p>
                {t.bio && <p className="body-s">{t.bio}</p>}
                {t.edu && <p className="person-edu">{t.edu}</p>}
              </Reveal>
            ))}
          </div>
          <Reveal className="team-follow">
            <a href={LINKEDIN} target="_blank" rel="noopener" className="btn btn--ghost">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
              Follow Hovernest on LinkedIn
            </a>
          </Reveal>
        </div>
      </section>

      <LogoStrip />

      <section className="section section--dark" id="gallery">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow eyebrow--light">Gallery</p><SplitText as="h2" className="mega mega--light">Missions, technology<br />and field operations.</SplitText></Reveal>
          <div className="gallery">
            {GALLERY.map((g, i) => (
              <Reveal key={g.src} as="figure" className={`gallery-tile ${i === 0 ? 'is-wide' : ''}`} delay={(i % 3) * 70}>
                <img src={g.src} alt={g.t} loading="lazy" />
                <figcaption><span>{g.k}</span><strong>{g.t}</strong><em>{g.l}</em></figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap split-cta">
          <Reveal>
            <SplitText as="h2" className="mega">Help build the future of autonomous logistics.</SplitText>
            <p className="body-m">{SITE.legalName} · {SITE.address.join(' ')}</p>
          </Reveal>
          <Reveal className="split-cta-actions" delay={100}>
            <Link href="/careers" className="btn btn--primary">View open roles</Link>
            <Link href="/partner" className="btn btn--ghost">Partner with Us</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
