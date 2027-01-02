import { INTERNSHIP } from '@/lib/site';
import { IconArrow } from './Icons';

type Props = { label?: string; className?: string; showPrice?: boolean; variant?: 'primary' | 'light' };

/** The single conversion action on the site: goes to the application form embedded on the internship page. */
export default function EnrollButton({ label = 'Apply Now', className = '', showPrice = true, variant = 'primary' }: Props) {
  return (
    <a
      href="/internship#apply"
      className={`btn btn--${variant} btn--enroll ${className}`}
      data-cta="enroll"
    >
      <span>{label}{showPrice ? ` — ${INTERNSHIP.price}` : ''}</span>
      <IconArrow className="btn-ico" />
    </a>
  );
}
