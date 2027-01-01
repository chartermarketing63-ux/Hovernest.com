'use client';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/site';

const TYPES = ['Pilot programme', 'Request a Demo', 'Product Quote', 'Partnership', 'Careers / Internship', 'Simulator', 'Technical Support', 'Other'];
const TIMELINES = ['Immediate (0–1 month)', 'Short-term (1–3 months)', 'Medium-term (3–6 months)', 'Long-term (6+ months)'];
const LABELS: Record<string, string> = {
  name: 'Full name', email: 'Email', phone: 'Phone', org: 'Company / Organisation',
  type: 'Inquiry type', timeline: 'Deployment timeline', message: 'Message',
};

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function PartnerForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [fallback, setFallback] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // prefill from links like /partner?type=Product%20Quote&product=...
    const q = new URLSearchParams(window.location.search);
    const f = formRef.current;
    if (!f) return;
    const type = q.get('type');
    if (type && TYPES.includes(type)) (f.elements.namedItem('type') as HTMLSelectElement).value = type;
    const product = q.get('product');
    if (product) (f.elements.namedItem('message') as HTMLTextAreaElement).value = `I'd like a quote for: ${product}\n\n`;
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get('_honey')) return; // bot
    const data: Record<string, string> = {};
    for (const k of Object.keys(LABELS)) data[LABELS[k]] = String(f.get(k) ?? '').trim();
    const subject = `Partner enquiry: ${data['Inquiry type']} — ${data['Company / Organisation'] || data['Full name']}`;
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
    setFallback(`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setStatus('sending');
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: subject, _replyto: data.Email, _template: 'table', _captcha: 'false' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false || json.success === 'false') throw new Error(json.message || res.statusText);
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form form-done" role="status">
        <p className="eyebrow">Message sent</p>
        <h2 className="mega mega--sm">Thank you. We&apos;ll be in touch.</h2>
        <p className="body-m">Your details have reached our team at {SITE.email}. We reply within 24–48 hours.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label>Phone<input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" /></label>
        <label>Company / Organisation<input name="org" autoComplete="organization" /></label>
      </div>
      <div className="form-row">
        <label>Inquiry type
          <select name="type" defaultValue={TYPES[0]}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label>Deployment timeline
          <select name="timeline" defaultValue={TIMELINES[1]}>{TIMELINES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      <label>Your message<textarea name="message" rows={5} required /></label>
      <div className="sr-only" aria-hidden><input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn btn--primary btn--block" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'error' && (
        <p className="form-note" role="alert">
          The message couldn&apos;t be sent just now. <a href={fallback}>Send it by email instead</a>, or write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      )}
    </form>
  );
}
