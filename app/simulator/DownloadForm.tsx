'use client';
import { useState } from 'react';
import { SITE, SIMULATOR } from '@/lib/site';

const ROLES = ['Student', 'Teacher / Faculty', 'Working professional', 'Drone pilot / Hobbyist', 'Other'];
const LABELS: Record<string, string> = {
  name: 'Full name', email: 'Email', phone: 'Phone', org: 'School / College / Company',
  role: 'I am a', city: 'City', transmitter: 'Has FlySky FS-SM600 transmitter',
};

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function DownloadForm() {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get('_honey')) return;
    const data: Record<string, string> = {};
    for (const k of Object.keys(LABELS)) data[LABELS[k]] = k === 'transmitter' ? (f.get(k) ? 'Yes' : 'No') : String(f.get(k) ?? '').trim();
    setStatus('sending');
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: `AeroSim download: ${data['Full name']} (${data['School / College / Company']})`, _replyto: data.Email, _template: 'table', _captcha: 'false' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false || json.success === 'false') throw new Error();
    } catch {
      // Never block a free download on the email service: log nothing, let them through.
    }
    setStatus('done');
    // Start the download straight away; the button below stays as a fallback.
    if (SIMULATOR.downloadUrl) {
      const a = document.createElement('a');
      a.href = SIMULATOR.downloadUrl;
      a.download = '';
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  if (status === 'done') {
    return (
      <div className="form form-done" role="status">
        <p className="eyebrow">Thank you</p>
        {SIMULATOR.downloadUrl ? (
          <>
            <h3 className="mega mega--sm">Your download has started.</h3>
            <p className="body-m">HOVERNEST AEROSIM for Windows 11 (64-bit). If it didn&apos;t start, use the button.</p>
            <a href={SIMULATOR.downloadUrl} className="btn btn--primary btn--lg" download rel="noopener">Download AeroSim</a>
            <p className="form-note">On Windows, if SmartScreen warns you, click “More info”, then “Run anyway”.</p>
          </>
        ) : (
          <>
            <h3 className="mega mega--sm">You&apos;re on the list.</h3>
            <p className="body-m">AeroSim is almost ready. We&apos;ll email your free download link as soon as it launches.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" /></label>
        <label>City<input name="city" autoComplete="address-level2" /></label>
      </div>
      <label>School / College / Company<input name="org" required autoComplete="organization" /></label>
      <label>I am a
        <select name="role" defaultValue={ROLES[0]}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
      </label>
      <label className="form-check"><input type="checkbox" name="transmitter" /> I have a FlySky FS-SM600 USB transmitter</label>
      <div className="sr-only" aria-hidden><input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn btn--primary btn--block btn--lg" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Please wait…' : SIMULATOR.downloadUrl ? 'Get free download' : 'Get free access'}
      </button>
      <p className="form-note">{SIMULATOR.downloadUrl ? 'Free. The download starts right after you submit. We use your details only for AeroSim updates.' : 'Free. We use your details only to send the download and AeroSim updates.'}</p>
    </form>
  );
}
