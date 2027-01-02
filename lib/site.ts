// Central place for everything you may want to change without touching layout code.

export const SITE = {
  name: 'Hovernest',
  legalName: 'Hovernest Private Limited',
  url: 'https://hovernest.com',
  tagline: 'Drone delivery, built for India.',
  goal: "Our goal is to become India's largest drone delivery partner by 2030.",
  email: 'info@hovernest.com',
  // Hovernest has one inbox: careers, privacy and legal mail all go to info@.
  careersEmail: 'info@hovernest.com',
  privacyEmail: 'info@hovernest.com',
  legalEmail: 'info@hovernest.com',
  // Where the Partner with Us form is delivered. FormSubmit emails every submission to SITE.email.
  // The very first submission triggers a one-time "Activate form" email to that inbox: click it once.
  // To use another service (Formspree, Web3Forms…) set NEXT_PUBLIC_FORM_ENDPOINT in Vercel.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || 'https://formsubmit.co/ajax/info@hovernest.com',
  address: ['JAYA PLAZA, 25/10, 60FT Road,', 'SivaSakthi Nagar, Annanur, Cholambedu,', 'Chennai, Tamil Nadu 600062'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=JAYA+PLAZA+60FT+Road+Annanur+Chennai+600062',
  hours: [
    ['Monday – Friday', '9:00 AM – 6:00 PM IST'],
    ['Saturday', '10:00 AM – 4:00 PM IST'],
    ['Sunday', 'Closed'],
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/hovernest/' },
    { label: 'Instagram', href: 'https://www.instagram.com/hovernest.com_/' },
    { label: 'X (Twitter)', href: 'https://x.com/Hovernest_com' },
  ],
};

// Internship application form (Zoho Forms). Every Apply / Enroll button opens it.
// Override with NEXT_PUBLIC_APPLY_URL in Vercel → Project → Settings → Environment Variables.
export const APPLY_URL =
  process.env.NEXT_PUBLIC_APPLY_URL ||
  'https://forms.zohopublic.in/infohove1/form/HovernestOnlineDroneInternshipApplicationEnrolment/formperma/jV64Vab5jdX6KRKoc0McCuMZHHYrzWlaqVWZyPTdyVk';

// Razorpay payment page for the ₹3,999 internship fee. The Zoho form redirects here after submit;
// the internship page also links to it for people who applied but didn't finish paying.
export const RAZORPAY_URL = process.env.NEXT_PUBLIC_RAZORPAY_URL || 'https://rzp.io/rzp/BCHjfVv';

// The SaaS-style promo video for the top of the internship page.
// Drop an .mp4 into /public/video/ and set the path, or use a YouTube/Vimeo/Loom embed URL.
export const INTERNSHIP_VIDEO = {
  src: process.env.NEXT_PUBLIC_INTERNSHIP_VIDEO || '',
  poster: '/creatives/lab-dark.webp',
};

// HOVERNEST AEROSIM: free download, gated by a short form (details are emailed to SITE.email).
//  - downloadUrl: link to the installer (e.g. a Google Drive / GitHub release / R2 link).
//    Empty = after the form, people are told we'll email the download link when it's ready.
//  - video: an .mp4 in /public/video/ or a YouTube/Vimeo embed URL. Empty = a "preview coming soon" panel.
export const SIMULATOR = {
  name: 'Hovernest AeroSim',
  price: 'Free',
  // The AeroSim installer lives in GitHub Releases on the website repo. "latest" always points at the newest
  // release, so a new version only needs a new release with a file of exactly this name.
  // RELEASE_DOWNLOAD = 'https://github.com/chartermarketing63-ux/Hovernest.com/releases/latest/download/Hovernest-AeroSim-Setup.zip'
  downloadUrl: process.env.NEXT_PUBLIC_SIMULATOR_DOWNLOAD_URL || '', // switch on once the release exists: RELEASE_DOWNLOAD
  video: process.env.NEXT_PUBLIC_SIMULATOR_VIDEO || '',
  // Real AeroSim screenshots, kept in public/aerosim/. The first one is the large hero picture;
  // the rest form the gallery. While this list is empty the page shows a drawn flight view instead.
  shots: [
    { src: '/aerosim/camera-drone-nest.webp', alt: 'A camera drone hovering over the helipad at the Hovernest nest in AeroSim', caption: 'Camera drone at the Hovernest nest' },
    { src: '/aerosim/aerobatic-lake.webp', alt: 'A purple Hovernest aerobatic plane banking over the lake next to the runway', caption: 'Aerobatic monoplane over the lake' },
    { src: '/aerosim/sprayer-nest.webp', alt: 'An agricultural spraying drone with a white tank hovering over the helipad', caption: 'Agricultural sprayer, ready to work' },
    { src: '/aerosim/aerobatic-sunset.webp', alt: 'The aerobatic plane flying low past the runway in evening light', caption: 'Evening flight past the runway' },
  ] as { src: string; alt: string; caption?: string }[],
};

export const INTERNSHIP = {
  price: '₹3,999',
  duration: '1 month',
  mode: 'Online',
  format: 'One individual project per student',
  prize: '₹10,000',
  prizeExtras: ['A mystery gift', 'A drone named after you'],
};

export type Track = {
  id: string;
  n: string;
  title: string;
  short: string;
  blurb: string;
  examples: string;
  departments: string[];
  modules: string[];
  icon: 'gear' | 'chip' | 'code';
  image: string;
};

export const TRACKS: Track[] = [
  {
    id: 'hardware',
    n: '01',
    title: 'Drone Hardware and Design',
    short: 'Hardware & Design',
    blurb: 'Shape the aircraft. Design what it carries and where it lands.',
    examples: 'Airframe design, payload bays, and temperature-controlled medical boxes.',
    departments: [
      'Mechanical', 'Aerospace', 'Mechatronics', 'Production', 'Industrial',
      'Civil', 'Architecture', 'Biomedical', 'Chemical', 'Pharma',
    ],
    modules: [
      'Airframe design',
      'Payload bay and payload drop mechanism',
      'Propulsion and propeller design',
      'Temperature-controlled medical box (vaccines, blood, medicines)',
      'Drone hub, landing pad, and battery swap station',
      'Manufacturing plan and cost reduction',
      'Safety case and DGCA compliance checklist',
    ],
    icon: 'gear',
    image: '/internship/hardware.webp',
  },
  {
    id: 'electronics',
    n: '02',
    title: 'Drone Electronics and Embedded Systems',
    short: 'Electronics & Embedded',
    blurb: 'Give it senses, power and reflexes.',
    examples: 'Sensors, battery management, and flight control.',
    departments: ['ECE', 'EEE', 'Instrumentation', 'Robotics'],
    modules: [
      'Battery management system',
      'Sensor integration',
      'Telemetry and radio link',
      'Power distribution',
      'Flight control logic',
      'Failsafe and return-to-base',
      'Battery health monitoring hardware',
    ],
    icon: 'chip',
    image: '/internship/electronics.webp',
  },
  {
    id: 'software',
    n: '03',
    title: 'Drone Software and AI',
    short: 'Software & AI',
    blurb: 'Build the apps and intelligence that run the fleet.',
    examples: 'Ordering apps, live tracking, and AI route planning.',
    departments: ['CSE', 'IT', 'AI/ML', 'Data Science', 'Cybersecurity'],
    modules: [
      'Hospital and customer ordering app',
      'Live tracking and notifications',
      'Ground control station',
      'Fleet admin dashboard',
      'Backend and API',
      'Route and weather optimizer (AI)',
      'Vision module (AI) for obstacles and safe landing',
      'Maintenance app',
      'Security module',
      'Analytics and reports',
      'Emergency alerts',
      'Simulator',
    ],
    icon: 'code',
    image: '/internship/software.webp',
  },
];

export const JUDGING = ['Performance', 'Safety', 'Cost', 'Originality', 'Presentation'];

export const NAV = [
  { href: '/technology', label: 'Technology' },
  { href: '/internship', label: 'Internship' },
  { href: '/simulator', label: 'Simulator' },
  { href: '/company', label: 'Company' },
  { href: '/careers', label: 'Careers' },
];
