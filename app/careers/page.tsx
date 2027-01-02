import type { Metadata } from 'next';
import { pageMeta, breadcrumb, abs, ORG_REF, POSTAL_ADDRESS } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import ApplyForm from './ApplyForm';
import RoleApply from './RoleApply';
import { CAREERS } from '@/lib/content';
import { SITE } from '@/lib/site';
import SplitText from '@/components/SplitText';

export const metadata: Metadata = pageMeta({
  title: 'Careers — Drone Jobs in Chennai',
  description: 'Join Hovernest in Chennai. Open roles: Senior PCB Designer, Aerodynamics Engineer, Software Lead, Electronics Engineer, Drone Embedded Firmware Engineer, Avionics Technician and Drone Pilot.',
  path: '/careers',
});

// Google for Jobs: each opening as a JobPosting. Update CAREERS.posted when roles change.
const JOBS_LD = CAREERS.roles.map((r) => {
  const validThrough = new Date(CAREERS.posted);
  validThrough.setDate(validThrough.getDate() + 90);
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: r.t,
    description: `<p>${r.d}</p><p>Team: ${r.team}. Location: ${r.loc}.</p><p>Perks: ${CAREERS.perks.map((p) => p.t).join(', ')}.</p>`,
    datePosted: CAREERS.posted,
    validThrough: validThrough.toISOString().slice(0, 10),
    employmentType: 'FULL_TIME',
    hiringOrganization: ORG_REF,
    jobLocation: { '@type': 'Place', address: POSTAL_ADDRESS },
    directApply: true,
    url: abs('/careers#apply'),
    industry: 'Aerospace and drones',
  };
});

export default function CareersPage() {
  return (
    <>
      <JsonLd data={[breadcrumb([['Careers', '/careers']]), ...JOBS_LD]} />
      <section className="phero">
        <div className="wrap">
          <p className="eyebrow">Careers at Hovernest</p>
          <SplitText as="h1" className="mega mega--xxl">Real hardware.<br />Real autonomy.<br />Real impact.</SplitText>
          <p className="body-l">Join a team building India&apos;s next aerospace company: AI-native drones, flight software and autonomous systems engineering.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">How we work</p><SplitText as="h2" className="mega">Small by choice.<br />High leverage by design.</SplitText></Reveal>
          <div className="cards4">
            {CAREERS.how.map((h, i) => (
              <Reveal key={h.t} className="card" delay={i * 70}><span className="card-n">0{i + 1}</span><h3>{h.t}</h3><p>{h.d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" id="roles">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">Open positions</p><SplitText as="h2" className="mega">Build something<br />that flies.</SplitText></Reveal>
          <div className="roles">
            {CAREERS.roles.map((r) => (
              <Reveal key={r.t} className="role">
                <div>
                  <h3>{r.t}</h3>
                  <p className="role-meta">{r.team} · {r.loc} · {r.type}</p>
                  {r.d && <p className="body-s">{r.d}</p>}
                </div>
                <RoleApply role={r.t} />
              </Reveal>
            ))}
          </div>
          <p className="body-s roles-note">Don&apos;t see a matching role? Apply with &quot;Other / open application&quot; below, or email your resume to <a href={`mailto:${SITE.careersEmail}?subject=${encodeURIComponent('Open application')}`}>{SITE.careersEmail}</a>. We respond within five business days.</p>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow eyebrow--light">Hiring process</p><SplitText as="h2" className="mega mega--light">Four steps.<br />No mazes.</SplitText></Reveal>
          <ol className="pathway pathway--4">
            {CAREERS.process.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 70}><span className="pathway-n">0{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">Why Hovernest</p><SplitText as="h2" className="mega">What the work<br />comes with.</SplitText></Reveal>
          <div className="perks">
            {CAREERS.perks.map((p, i) => <Reveal key={p.t} className="perk" delay={(i % 3) * 70}><h3>{p.t}</h3><p>{p.d}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section section--cream" id="apply">
        <div className="wrap partner-grid">
          <Reveal>
            <p className="eyebrow">Apply</p>
            <SplitText as="h2" className="mega">Send us<br />your application.</SplitText>
            <p className="body-m apply-side">Pick a role, add a link to your resume and tell us what you have built. Your application goes straight to our team at {SITE.careersEmail}.</p>
          </Reveal>
          <Reveal delay={100}><ApplyForm /></Reveal>
        </div>
      </section>
    </>
  );
}
