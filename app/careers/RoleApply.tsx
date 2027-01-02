'use client';

/** Fills the role in the application form and scrolls to it. */
export default function RoleApply({ role }: { role: string }) {
  return (
    <a
      className="btn btn--ghost btn--sm"
      href={`?role=${encodeURIComponent(role)}#apply`}
      onClick={(e) => {
        e.preventDefault();
        history.replaceState(null, '', `?role=${encodeURIComponent(role)}#apply`);
        window.dispatchEvent(new Event('hn-role'));
        document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      Apply now
    </a>
  );
}
