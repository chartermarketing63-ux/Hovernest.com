// Content carried over from the previous hovernest.com site.

export const RECOGNITION = [
  { name: 'Startup India', sub: 'DPIIT recognised' },
  { name: 'StartupTN', sub: 'Govt. of Tamil Nadu' },
  { name: 'NVIDIA Inception', logo: '/images/partners/nvidia.svg' },
  { name: 'Zoho for Startups', logo: '/images/partners/zoho.svg' },
  { name: 'RazorpayX', logo: '/images/partners/razorpayx.svg' },
];

export const USE_CASES = [
  {
    title: ['Medicine', 'when it matters'],
    body: 'Our flagship VTOL use case: long-range, autonomous delivery of blood, vaccines and medicines for healthcare operations.',
    image: '/hatze/cruise.webp',
    alt: 'HATZE D1 concept render cruising over a city',
  },
  {
    title: ['Fields,', 'sprayed smarter'],
    body: 'Precision spraying, crop monitoring and variable-rate application over complex terrain.',
    image: '/hatze/city.webp',
    alt: 'HATZE D1 concept render flying over city streets',
  },
  {
    title: ['Inspection', 'at full speed'],
    body: 'High-speed FPV operations for industrial inspection, search and rescue, and reconnaissance.',
    image: '/hatze/capsule.webp',
    alt: 'HATZE D1 concept render with its delivery capsule',
  },
];

export const COMMITMENTS = [
  {
    title: 'Autonomous.',
    body: 'AI-native VTOL systems that sense, plan and adapt, reducing human dependency in complex logistics environments.',
    image: '/hatze/studio.webp',
  },
  {
    title: 'Accessible.',
    body: 'Deployable in remote terrain, high-altitude corridors and underserved infrastructure zones with minimal ground setup.',
    image: '/hatze/detail.webp',
  },
  {
    title: 'Safe.',
    body: 'Every system decision is backed by built-in redundancy, deterministic failover logic and operational risk registers.',
    image: '/images/site/planning_room.webp',
  },
];

export const COMPLIANCE = ['DGCA compliance-ready', 'BVLOS subject to DGCA approval', 'PX4 / Ardupilot compatible'];

export const NEUROFC = {
  stats: [
    { v: '<20 ms', l: 'Adversarial response' },
    { v: '+18%', l: 'Range optimisation' },
    { v: '3', l: 'Decision threads' },
  ],
  how: [
    { t: 'On-device inference', d: 'NVIDIA Jetson-class edge compute' },
    { t: 'Telemetry resilience', d: '4G/5G + RF channels' },
    { t: 'Open integration', d: 'PX4 / Ardupilot · MAVLINK · SDK' },
  ],
};

// HATZE D1 (R07): calculated design targets for a preliminary design, not tested figures.
export const HATZE = {
  name: 'HATZE D1',
  version: 'R07',
  note: 'Design targets for the preliminary HATZE D1 (R07) design.',
};
export const HERO_SPECS = [
  { v: '3', u: 'kg', l: 'Payload' },
  { v: '~79', u: 'km/h', l: 'Cruise speed (22 m/s)' },
  { v: '~10', u: 'km', l: 'Range each way from the nest' },
  { v: '3.0', u: 'm', l: 'Wingspan' },
];

export const PATHWAY = [
  { t: 'Discovery', d: 'Mission objectives, terrain parameters, regulatory context and operational constraints are assessed and classified.' },
  { t: 'Planning', d: 'Flight corridors, sensor configurations, airspace clearances and mission risk registers are compiled and finalised.' },
  { t: 'Deployment', d: 'Certified crews execute the programme with live telemetry streams, on-site engineering support and continuous data validation.' },
  { t: 'Validation', d: 'All data outputs are cross-referenced against mission success criteria and KPIs established during scoping.' },
  { t: 'Scale', d: 'Validated programmes transition to recurring deployment cycles or fleet-scale operations under mission agreements.' },
];

export type Product = {
  id: string;
  code: string;
  status: 'Available' | 'Pre-order';
  name: string;
  tagline: string;
  desc: string;
  specs: [string, string][];
  features: string[];
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'neurofc', code: 'SPEC-01', status: 'Available', name: 'NeuroFC Flight Controller',
    tagline: 'AI-native flight control for autonomous UAV operations.',
    desc: 'Mission planning, onboard inference and real-time command and control across UAV operations.',
    specs: [['Compute', 'NVIDIA Jetson-class edge'], ['Sensors', 'IMU, GPS, vision'], ['Link', '4G/5G, RF telemetry']],
    features: ['Real-time AI inference onboard', 'Autonomous decision making', 'Modular architecture', 'Object detection, path optimisation, swarm-ready (future)'],
    image: '/images/site/neurofc_board.webp',
  },
  {
    id: 'parts', code: 'SPEC-02', status: 'Available', name: 'Spare Parts & Accessories',
    tagline: 'High-durability, modular replacement ecosystem.',
    desc: 'Keeps fleets mission-ready with rapid replacement cycles and broad platform compatibility.',
    specs: [['Range', 'Props, batteries, motors, ESCs, frames, sensors']],
    features: ['High durability', 'Compatible across Hovernest systems', 'Easy replacement and modularity'],
    image: '/images/site/spare_parts.webp',
  },
];

// Leadership (from the team sheet; contact details and dates of birth are deliberately not published).
export const TEAM = [
  {
    name: 'Brighten Samuel', role: 'Founder & CEO',
    bio: 'Leads Hovernest with three years of building the company. Expertise in CAD, robotics and drone training.',
    edu: 'BE Mechatronics Engineering, Agni College of Technology',
    initials: 'BS',
  },
  {
    name: 'Sathish Kumar', role: 'Co-Founder & Chief Product Officer',
    bio: 'Leads product development, 3D printing and rapid prototyping.',
    edu: 'BE Mechatronics Engineering, Agni College of Technology',
    initials: 'SK',
  },
  {
    name: 'Hariharan', role: 'Chief Technology Officer',
    bio: 'Leads aerodynamics and printed circuit board design.',
    edu: 'BE Electrical and Electronics Engineering, Agni College of Technology',
    initials: 'H',
  },
  {
    name: 'Lakshmi Prabha Kasiviswanathan', role: 'Aerospace Consultant',
    bio: 'Advises on propulsion, astrodynamics and systems engineering.',
    edu: 'BE Aerospace Engineering, Agni College of Technology · MS Aerospace, University of Colorado Boulder (pursuing)',
    initials: 'LK',
  },
];

export const GALLERY = [
  { src: '/hatze/studio.webp', k: 'Concept render', t: 'HATZE D1 with its delivery capsule', l: 'Design R07' },
  { src: '/hatze/cruise.webp', k: 'Concept render', t: 'Forward flight on the wing', l: 'HATZE D1 film' },
  { src: '/hatze/city.webp', k: 'Concept render', t: 'Over an Indian city', l: 'HATZE D1 film' },
  { src: '/hatze/capsule.webp', k: 'Concept render', t: 'Drone and capsule', l: 'HATZE D1 film' },
  { src: '/images/site/neurofc_board.webp', k: 'Edge AI flight controller', t: 'NeuroFC board assembly', l: 'Hovernest R&D' },
  { src: '/images/site/planning_room.webp', k: 'Telemetry operations', t: 'Mission planning room', l: 'Chennai HQ' },
  { src: '/hatze/detail.webp', k: 'Concept render', t: 'The arch tail', l: 'HATZE D1 film' },
  { src: '/hatze/logo.webp', k: 'Concept render', t: 'HATZE D1 by Hovernest', l: 'HATZE D1 film' },
];

export const CAREERS = {
  // Date the openings were published (YYYY-MM-DD). Google for Jobs shows listings for 90 days from this date.
  posted: '2027-01-02',
  how: [
    { t: 'Fast-paced by design', d: 'Decisions are made in hours, not weeks. Everyone has the context and authority to move without approval chains.' },
    { t: 'Ownership-driven work', d: 'You own the problem end to end, from concept to flight. No hand-off culture. No work that gets shelved.' },
    { t: 'Innovation without permission', d: 'Ideas are judged on merit. If a better approach exists, we want to know, whoever surfaces it.' },
    { t: 'Real-world impact', d: 'What we build operates in medical corridors, agricultural fields and infrastructure sites. The stakes are real.' },
  ],
  roles: [
    {
      t: 'Senior PCB Designer', team: 'Electronics', loc: 'Chennai, India', type: 'Full-time',
      d: 'Lead schematic and multi-layer PCB layout for flight controllers, power distribution and sensor boards. Own design for manufacture, EMI and bring-up.',
    },
    {
      t: 'Aerodynamics Engineer', team: 'Aerospace Engineering', loc: 'Chennai, India', type: 'Full-time',
      d: 'Shape the airframe and propulsion of our VTOL delivery drone. CFD, wing and propeller design, and wind-tunnel and flight-test validation.',
    },
    {
      t: 'Software Lead', team: 'Software & AI', loc: 'Chennai, India · Hybrid', type: 'Full-time',
      d: 'Lead the team building our ground control, fleet dashboard and ordering apps. Set the architecture, review code and ship with the team.',
    },
    {
      t: 'Electronics Engineer', team: 'Electronics', loc: 'Chennai, India', type: 'Full-time',
      d: 'Integrate sensors, batteries, radios and motors into the aircraft. Test, debug and keep the electronics reliable in the field.',
    },
    {
      t: 'Drone Embedded Firmware Engineer', team: 'Flight Controllers & Firmware', loc: 'Chennai, India', type: 'Full-time',
      d: 'Write the firmware that flies the aircraft: sensor drivers, flight control loops, telemetry and failsafes on our flight controller.',
    },
    {
      t: 'Avionics Technician', team: 'Aircraft Build & Maintenance', loc: 'Chennai, India', type: 'Full-time',
      d: 'Assemble, wire and maintain our drones. Install and test avionics, run pre-flight checks and keep every aircraft ready to fly.',
    },
    {
      t: 'Drone Pilot', team: 'Flight Operations', loc: 'Chennai, India · Field work', type: 'Full-time',
      d: 'Fly test and demonstration missions, log flight data and report issues to engineering. A DGCA Remote Pilot Certificate is preferred.',
    },
  ],
  process: [
    { t: 'Application', d: 'Apply with the form on this page or by email. A link to your resume is enough; portfolio or GitHub links are valued.' },
    { t: 'Technical task', d: 'A focused, time-bounded take-home scoped to your discipline. We respect your time.' },
    { t: 'Interview', d: 'A technical conversation with the team you will work in. No trick questions; we discuss real problems.' },
    { t: 'Offer', d: 'If there is a mutual fit, we move fast. Offers go out within three business days of the final interview.' },
  ],
  perks: [
    { t: 'Competitive salary', d: 'Benchmarked against Indian deep-tech and aerospace companies.' },
    { t: 'ESOP / equity', d: 'Early employees share in what we build.' },
    { t: 'Health coverage', d: 'For you and your dependents from day one.' },
    { t: 'Learning budget', d: 'Courses, conferences, certifications and books.' },
    { t: 'Flexible hours', d: 'We care about what ships, not when you log in.' },
    { t: 'Flight access', d: 'Hands-on time with real hardware. See your work fly, often within your first month.' },
  ],
};

export const ARTICLE = {
  slug: 'ai-flight-controllers',
  category: 'Technology',
  date: 'March 12, 2025',
  read: '7 min read',
  title: 'How AI is Transforming Drone Flight Controllers',
  dek: 'NeuroFC and the shift from rule-based autopilots to onboard adaptive intelligence.',
  author: 'Brighten Samuel',
  authorRole: 'Founder & CEO',
  image: '/images/site/neurofc_board.webp',
  body: [
    { p: 'AI is no longer an add-on in drones — it is becoming the brain. Traditional flight controllers rely on predefined logic: fixed PID loops, hardcoded thresholds, and rules written for conditions the engineer imagined at design time. The real world does not behave that way.' },
    { h: 'What modern AI flight stacks can do' },
    { p: 'Modern AI-native flight stacks replace static logic with layered decision architectures that treat every flight as a data problem. Instead of following instructions, the system is continuously observing, modelling, and adapting.' },
    { q: 'Traditional autopilots are reactive. AI flight stacks are anticipatory — and that distinction defines what is operationally possible.' },
    { h: 'Introducing NeuroFC' },
    { p: 'At Hovernest, we are building NeuroFC — a modular AI-powered flight controller designed for real-time decision-making onboard drones, not in the cloud. Cloud-dependent autonomy introduces latency that is incompatible with low-altitude operations. NeuroFC runs its full inference pipeline on-device, within the hard real-time constraints required for safe flight.' },
    { p: 'The architecture runs three parallel threads — perception, world-modelling, and mission cognition — unified by a deterministic arbitration kernel. When sensor inputs degrade or conditions shift, the system does not freeze or fall back to manual; it reconfigures and continues executing.' },
    { h: 'What this means for operators' },
    { p: 'For operators, NeuroFC means fewer mission aborts, lower cognitive load, and reliable performance in conditions that would ground conventional platforms. The data captured during each flight feeds back into model refinement — the longer a fleet operates, the better its judgment becomes.' },
    { p: 'This is not incremental improvement over existing autopilots. It is a different class of system entirely — one that treats flight intelligence as a software problem with a continuously improving solution.' },
  ] as ({ p: string } | { h: string } | { q: string })[],
};

export const LEGAL: Record<string, { title: string; sub: string; sections: [string, string][] }> = {
  privacy: {
    title: 'Privacy Policy',
    sub: 'How Hovernest collects, uses, and protects your information.',
    sections: [
      ['Information we collect', 'We collect information you provide directly to us, such as when you create an account, fill out a form, request a demo, or contact us for support. This may include your name, email address, phone number, company information, and any other information you choose to provide.'],
      ['How we use your information', 'We use the information we collect to provide, maintain, and improve our services, to process your requests, to communicate with you, and to send you technical notices and support messages.'],
      ['Information sharing', 'We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.'],
      ['Your rights', 'You have the right to access, update, or delete your personal information at any time. To exercise these rights, please contact us at info@hovernest.com.'],
      ['Contact us', 'If you have any questions about this Privacy Policy, please contact us at info@hovernest.com.'],
    ],
  },
  terms: {
    title: 'Terms of Service',
    sub: "The terms and conditions governing the use of Hovernest's website and services.",
    sections: [
      ['Acceptance of terms', "By accessing and using Hovernest's website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services."],
      ['Use of services', 'You agree to use our services only for lawful purposes and in accordance with these Terms. You are responsible for ensuring that your use of the services complies with all applicable laws and regulations.'],
      ['Limitation of liability', 'Hovernest shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services.'],
      ['Contact', 'If you have any questions about these Terms, please contact us at info@hovernest.com.'],
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    sub: 'How Hovernest uses cookies and related tracking technologies.',
    sections: [
      ['What are cookies', 'Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.'],
      ['Types of cookies we use', 'We use the following types of cookies: essential cookies required for the website to function, analytics cookies that help us understand how visitors interact with the site, and preference cookies that remember your settings between visits.'],
      ['Third-party services', 'We may use third-party services such as Google Analytics and Meta Pixel that also use cookies to collect information about your use of our website. These third parties have their own privacy policies governing their use of information.'],
      ['Contact', 'If you have any questions about our use of cookies, please contact us at info@hovernest.com.'],
    ],
  },
};

// HOVERNEST AEROSIM (free simulator). Keep aircraft names generic: no trademarked model names.
export const AEROSIM = {
  tagline: 'Fly virtually. Master reality.',
  lead: 'Learn to fly RC drones and aeroplanes on your PC, before you risk the real thing.',
  intro: 'HOVERNEST AEROSIM is a radio-control flight simulator for Windows 11. Every aircraft moves through simulated physics: motor thrust, wind, battery drain, ground effect and wing stall. Crash as often as you like, press reset and fly again.',
  fleet: [
    { n: '5', t: 'Drones', d: 'Training quad, camera drone, FPV racer, agricultural sprayer and heavy-lift hexacopter.' },
    { n: '5', t: 'Aeroplanes', d: 'An easy trainer, a classic tail-dragger, two wartime fighters and an aerobatic monoplane.' },
    { n: '1', t: 'HATZE D1', d: 'Our delivery VTOL: take off vertically, change to winged flight and release the delivery pod.' },
  ],
  features: [
    { t: 'Learn step by step', items: ['Five guided lessons, from your first take-off to a figure of eight', 'Five scored missions, including precision landing, a gate race and crosswind flying', 'Angle, Rate and Acro flight modes'] },
    { t: 'Fly your way', items: ['Designed for the FlySky FS-SM600 USB transmitter, with guided calibration', 'Use your sticks for the menus too, or fly with the keyboard', 'Chase, pilot, FPV and orbit cameras'] },
    { t: 'A world worth flying in', items: ['Mountain airfield with forest, lake, runway and live clouds', 'Six weather settings, from a calm morning to strong gusts'] },
    { t: 'Build and tune', items: ['Change propellers, motors, battery and weight, and see the estimated effect at once', 'Adjust the flight controller yourself', 'Record flights and export the data'] },
  ],
  included: ['Free to download, no payment', '11 aircraft, 5 guided lessons, 5 scored missions', 'Windows 11 (64-bit)', 'Your flights stay on your computer'],
  tested: 'Windows 11 (64-bit), NVIDIA RTX 2050 4 GB, 16 GB RAM',
  fine: 'Performance figures are estimates, not manufacturer data. The simulator does not replace certified flight training.',
};
