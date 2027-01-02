import type { Metadata } from 'next';
import { pageMeta, breadcrumb } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import LogoStrip from '@/components/LogoStrip';
import { COMMITMENTS, GALLERY, TEAM } from '@/lib/content';
import { SITE } from '@/lib/site';

import SplitText from '@/components/SplitText';
import SocialIcons from '@/components/SocialIcons';

export const metadata: Metadata = pageMeta({
  title: 'Company',
  description: "Hovernest Private Limited builds AI-native VTOL drone platforms in Chennai. Meet the team. Our goal: India's largest drone delivery partner by 2030.",
  path: '/company',
});

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={breadcrumb([['Company', '/company']])} />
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
            <p className="team-follow-k">Follow Hovernest</p>
            <SocialIcons only={['LinkedIn', 'Instagram', 'Email']} />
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
