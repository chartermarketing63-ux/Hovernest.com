'use client';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/site';
import { CAREERS } from '@/lib/content';

const ROLES = [...CAREERS.roles.map((r) => r.t), 'Other / open application'];
const LABELS: Record<string, string> = {
  role: 'Role', name: 'Full name', email: 'Email', phone: 'Phone', city: 'Current city',
  experience: 'Years of experience', resume: 'Resume link', portfolio: 'LinkedIn / portfolio / GitHub', message: 'Why Hovernest',
};

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Job application: emailed to SITE.careersEmail through the site's form endpoint. */
export default function ApplyForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [fallback, setFallback] = useState('');
  const ref = useRef<HTMLFormElement>(null);

  // "Apply" buttons link to /careers?role=...#apply
  useEffect(() => {
    const pick = () => {
      const role = new URLSearchParams(window.location.search).get('role');
      const sel = ref.current?.elements.namedItem('role') as HTMLSelectElement | null;
      if (role && sel && ROLES.includes(role)) sel.value = role;
    };
    pick();
    window.addEventListener('hn-role', pick);
    return () => window.removeEventListener('hn-role', pick);
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get('_honey')) return;
    const data: Record<string, string> = {};
    for (const k of Object.keys(LABELS)) data[LABELS[k]] = String(f.get(k) ?? '').trim();
    const subject = `Job application: ${data.Role} — ${data['Full name']}`;
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
    setFallback(`mailto:${SITE.careersEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setStatus('sending');
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: subject, _replyto: data.Email, _template: 'table', _captcha: 'false' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false || json.success === 'false') throw new Error();
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form form-done" role="status">
        <p className="eyebrow">Application sent</p>
        <h3 className="mega mega--sm">Thank you. We&apos;ll be in touch.</h3>
        <p className="body-m">We reply to every application within five business days.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>Apply for another role</button>
      </div>
    );
  }

  return (
    <form ref={ref} className="form" onSubmit={onSubmit}>
      <label>Role
        <select name="role" defaultValue={ROLES[0]}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
      </label>
      <div className="form-row">
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" /></label>
        <label>Current city<input name="city" autoComplete="address-level2" /></label>
      </div>
      <div className="form-row">
        <label>Years of experience<input name="experience" inputMode="numeric" placeholder="e.g. 4" /></label>
        <label>Resume link<input name="resume" type="url" required placeholder="Google Drive / Dropbox link" /></label>
      </div>
      <label>LinkedIn, portfolio or GitHub<input name="portfolio" type="url" placeholder="https://" /></label>
      <label>Why Hovernest?<textarea name="message" rows={4} placeholder="A few lines on what you have built and why drones." /></label>
      <div className="sr-only" aria-hidden><input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn btn--primary btn--block btn--lg" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send application'}
      </button>
      <p className="form-note">Make sure your resume link is set to &quot;anyone with the link can view&quot;.</p>
      {status === 'error' && (
        <p className="form-note" role="alert">
          It couldn&apos;t be sent just now. <a href={fallback}>Send it by email instead</a>, or write to <a href={`mailto:${SITE.careersEmail}`}>{SITE.careersEmail}</a>.
        </p>
      )}
    </form>
  );
}
