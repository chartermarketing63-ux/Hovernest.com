import type { Metadata } from 'next';
import { pageMeta, breadcrumb, abs, ORG_REF } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import EnrollButton from '@/components/EnrollButton';
import Reveal from '@/components/Reveal';
import StickyEnroll from '@/components/StickyEnroll';
import { IconCheck, IconShield } from '@/components/Icons';
import { INTERNSHIP, JUDGING, TRACKS, RAZORPAY_URL } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Drone Internship for College Students — ₹3,999',
  description: 'A 1-month online drone internship. Build one real module of a drone delivery system in Hardware & Design, Electronics & Embedded, or Software & AI. Overall winner gets ₹10,000, a mystery gift and a drone named after them.',
  path: '/internship',
  image: '/internship/hardware.webp',
});

const PER_DAY = '₹133';

const WHY = [
  { k: '1', u: 'real module', d: 'Part of the drone delivery system we are building. Not a textbook exercise.' },
  { k: '4', u: 'weeks', d: 'Online, on your own schedule. Finish in one month.' },
  { k: '₹10,000', u: 'top prize', d: 'Plus a mystery gift and a drone named after you.' },
];

const STEPS = [
  { t: 'Apply', d: 'Fill in the short form and pick your track.' },
  { t: 'Get your module', d: 'One module brief, just for you.' },
  { t: 'Build', d: 'Four weeks, online, at your own pace.' },
  { t: 'Present', d: 'Our engineers judge every project.' },
];

const FAQ = [
  { q: 'Who can apply?', a: 'College students from any branch. If your department is not listed under a track, pick the one closest to the work you want to do.' },
  { q: 'Is it fully online?', a: 'Yes. The whole internship is online and runs for one month.' },
  { q: 'Do I work in a team?', a: 'No. You work on your own module, so the project is entirely yours to present.' },
  { q: 'How do I pay?', a: `Submit the application form and you go straight to the ${INTERNSHIP.price} Razorpay payment page. If you closed it before paying, use the "Already applied? Pay here" link on this page.` },
  { q: 'How are winners chosen?', a: `Projects are judged on ${JUDGING.map((j) => j.toLowerCase()).join(', ')}. One winner per track, plus an overall winner who gets ${INTERNSHIP.prize}, a mystery gift and a drone named after them.` },
  { q: 'Which track should I pick?', a: 'Mechanical and aerospace students usually pick Hardware & Design. ECE, EEE and robotics pick Electronics & Embedded. CSE, IT and AI/ML pick Software & AI.' },
  { q: 'Who owns the work?', a: 'Designs and code made during the internship belong to Hovernest. Every student signs the internship agreement before starting.' },
];

const COURSE_LD = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Hovernest Online Drone Internship',
  description: 'A 1-month online drone internship for college students. Build one real module of a drone delivery system in Hardware & Design, Electronics & Embedded, or Software & AI.',
  provider: ORG_REF,
  url: abs('/internship'),
  inLanguage: 'en-IN',
  image: abs('/internship/hardware.webp'),
  educationalLevel: 'Undergraduate',
  teaches: TRACKS.map((t) => t.title),
  offers: { '@type': 'Offer', category: 'Paid', price: 3999, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: abs('/internship#apply') },
  hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: 'P4W', location: { '@type': 'VirtualLocation', url: abs('/internship') } },
};

export default function InternshipPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <div className="ap">
      <JsonLd data={[faqLd, COURSE_LD, breadcrumb([['Drone Internship', '/internship']])]} />

      {/* 1. Hero: one promise, one price, one action */}
      <section className="ap-hero">
        <div className="wrap ap-center">
          <p className="ap-kicker">Hovernest Drone Internship</p>
          <h1 className="ap-h1">Build real drone tech.<br /><span className="ap-grad">Not just a certificate.</span></h1>
          <p className="ap-lead">One month. Online. Your own module of India&apos;s drone delivery system, judged by our engineers.</p>
          <div className="ap-cta">
            <EnrollButton showPrice={false} className="btn--lg" />
            <a href="#tracks" className="ap-link">See the tracks ›</a>
          </div>
          <p className="ap-price-note">{INTERNSHIP.price}. Win {INTERNSHIP.prize}.</p>
        </div>
      </section>

      {/* 2. Why it is worth it */}
      <section className="ap-sec ap-sec--grey">
        <div className="wrap">
          <Reveal className="ap-head">
            <h2 className="ap-h2">Something real<br />to show in every interview.</h2>
          </Reveal>
          <div className="ap-stats">
            {WHY.map((w, i) => (
              <Reveal key={w.u} className="ap-stat" delay={i * 80}>
                <span className="ap-stat-k">{w.k}</span>
                <span className="ap-stat-u">{w.u}</span>
                <p>{w.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Tracks */}
      <section className="ap-sec" id="tracks">
        <div className="wrap">
          <Reveal className="ap-head">
            <p className="ap-kicker">Three tracks</p>
            <h2 className="ap-h2">Pick what you love building.</h2>
          </Reveal>
          <div className="ap-tracks">
            {TRACKS.map((t, i) => (
              <Reveal key={t.id} className="ap-track" delay={i * 80}>
                <img src={t.image} alt={`${t.short} internship track`} loading="lazy" />
                <h3>{t.short}</h3>
                <p>{t.examples}</p>
                <p className="ap-track-for">For {t.departments.slice(0, 4).join(', ')} and more</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="ap-sec ap-sec--grey">
        <div className="wrap">
          <Reveal className="ap-head">
            <h2 className="ap-h2">Four simple steps.</h2>
          </Reveal>
          <ol className="ap-steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 70}>
                <span>{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Prize */}
      <section className="ap-sec ap-sec--dark" data-nav-dark>
        <div className="wrap ap-center">
          <Reveal>
            <p className="ap-kicker ap-kicker--light">The prize</p>
            <h2 className="ap-h2 ap-h2--xl">{INTERNSHIP.prize}.</h2>
            <p className="ap-lead ap-lead--light">And a drone named after you. Plus a mystery gift.</p>
            <ul className="ap-chips">{JUDGING.map((j) => <li key={j}>{j}</li>)}</ul>
            <p className="ap-small">One winner per track. One overall winner.</p>
          </Reveal>
        </div>
      </section>

      {/* 6. Price + apply */}
      <section className="ap-sec" id="apply">
        <div className="wrap ap-center">
          <Reveal>
            <p className="ap-kicker">Your seat</p>
            <h2 className="ap-h2 ap-h2--xl">{INTERNSHIP.price}</h2>
            <p className="ap-lead">That&apos;s about {PER_DAY} a day for a month of real engineering.</p>
            <ul className="ap-checks">
              <li><IconCheck /> One real module, built by you</li>
              <li><IconCheck /> Judged by Hovernest engineers</li>
              <li><IconCheck /> A shot at {INTERNSHIP.prize} and a drone in your name</li>
            </ul>
          </Reveal>
        </div>
        <div className="wrap ap-center ap-pay">
          <EnrollButton showPrice={false} className="btn--lg" />
          <p className="ap-secure"><IconShield /> The form opens in a new tab. Submit it, then pay {INTERNSHIP.price} securely on Razorpay.</p>
          <p className="apply-help">Already applied? <a href={RAZORPAY_URL} target="_blank" rel="noopener">Pay {INTERNSHIP.price} here</a></p>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="ap-sec ap-sec--grey" id="faq">
        <div className="wrap ap-faq-wrap">
          <Reveal className="ap-head">
            <h2 className="ap-h2">Questions? Answers.</h2>
          </Reveal>
          <div className="faq ap-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="ap-fine">Designs and code belong to Hovernest. Agreement required.</p>
        </div>
      </section>
      <StickyEnroll />
    </div>
  );
}
