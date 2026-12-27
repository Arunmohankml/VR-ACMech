export interface AcServiceItem {
  id: string;
  title: string;
  category: 'Installation' | 'Cleaning & Care' | 'Repair & Gas' | 'Maintenance';
  shortSummary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  relatedBlogSlug?: string;
  relatedBlogTitle?: string;
  iconKey:
    | 'install'
    | 'uninstall'
    | 'general'
    | 'cleaning'
    | 'gas'
    | 'repair'
    | 'maintenance'
    | 'inspection';
}

export const AC_SERVICES: AcServiceItem[] = [
  {
    id: 'split-ac-installation',
    title: 'AC Installation',
    category: 'Installation',
    shortSummary:
      'Safe, level AC installation in Chennai for new or shifted indoor and outdoor units.',
    description:
      'Complete AC installation in Chennai with spirit-level wall mounting, insulated copper piping, proper drain slope, vacuuming, and cooling verification so your AC runs quietly and efficiently.',
    highlights: [
      'Level indoor & outdoor bracket mounting',
      'Insulated copper piping, vacuuming & wiring check',
      'Cooling output & water-drainage test after setup',
    ],
    image: '/images/ref-ac-outdoor-install.jpg',
    imageAlt: 'Technician performing AC installation in South Chennai for an outdoor condenser unit',
    relatedBlogSlug: 'ac-installation-height-copper-pipe-drain-tips',
    relatedBlogTitle: 'Proper AC Installation & Copper Pipe Tips',
    iconKey: 'install',
  },
  {
    id: 'ac-uninstallation',
    title: 'AC Uninstallation',
    category: 'Installation',
    shortSummary: 'Careful dismantling when shifting homes or replacing an old unit.',
    description:
      'Safe gas pump-down and careful removal of indoor and outdoor AC units without damaging walls, copper lines, or fittings.',
    highlights: [
      'Safe refrigerant lock-in before removal',
      'Neat disconnection of indoor & outdoor units',
      'Careful packing of brackets & connecting pipes',
    ],
    image: '/images/ref-ac-indoor-repair.jpg',
    imageAlt: 'Careful disconnection and handling of an indoor AC unit',
    relatedBlogSlug: 'ac-installation-height-copper-pipe-drain-tips',
    relatedBlogTitle: 'AC Shifting & Installation Guide',
    iconKey: 'uninstall',
  },
  {
    id: 'ac-general-service',
    title: 'AC General Service',
    category: 'Cleaning & Care',
    shortSummary:
      'Doorstep Split AC & Window AC service in Chennai for homes and offices.',
    description:
      'Thorough residential AC service and commercial AC service in Chennai covering filters, cooling coils, drain line, and airflow for Split and Window ACs.',
    highlights: [
      'Split AC & Window AC filter & coil wash',
      'Indoor coil & drain tray clearing',
      'Airflow & cooling temperature check',
    ],
    image: '/images/ref-ac-service-team.jpg',
    imageAlt: 'Technicians providing doorstep Split AC service in Chennai',
    relatedBlogSlug: 'when-to-service-split-ac-in-chennai-summer',
    relatedBlogTitle: 'AC Service Before Summer Guide',
    iconKey: 'general',
  },
  {
    id: 'ac-cleaning',
    title: 'AC Cleaning',
    category: 'Cleaning & Care',
    shortSummary: 'Deep dust & grime removal for healthier indoor air and better cooling.',
    description:
      'Focused cleaning of dusty blower wheels, indoor evaporator fins, and outdoor condenser coils for cleaner air and quieter operation.',
    highlights: [
      'Deep filter, blower & fin cleaning',
      'Outdoor condenser dust & debris wash',
      'Clears musty odours & blocked airflow',
    ],
    image: '/images/ref-ac-filter-mesh.png',
    imageAlt: 'Clean AC air filter mesh inside an indoor unit',
    relatedBlogSlug: 'foul-smell-from-ac-causes-and-deep-cleaning',
    relatedBlogTitle: 'AC Bad Smell & Deep Cleaning Guide',
    iconKey: 'cleaning',
  },
  {
    id: 'ac-gas-refilling',
    title: 'AC Gas Refilling',
    category: 'Repair & Gas',
    shortSummary:
      'AC gas charging and AC gas leak repair in Chennai when cooling drops.',
    description:
      'Nitrogen pressure testing, AC gas leak repair, vacuuming, and accurate AC gas charging in Chennai (R32, R410A, R22) when your AC blows warm air or freezes up.',
    highlights: [
      'Pressure & copper joint leak repair',
      'Accurate R32 & R410A AC gas charging',
      'Post-charging cooling performance test',
    ],
    image: '/images/ref-ac-coil-clean.png',
    imageAlt: 'AC cooling coil inspected during AC gas charging and leak repair in Chennai',
    relatedBlogSlug: 'ac-gas-refilling-signs-r32-r410a-chennai',
    relatedBlogTitle: 'AC Gas Refilling & Leak Check Guide',
    iconKey: 'gas',
  },
  {
    id: 'ac-repair-troubleshooting',
    title: 'AC Repair & Troubleshooting',
    category: 'Repair & Gas',
    shortSummary:
      'Fast AC repair in Chennai for cooling drops, compressor faults, water leaks, or PCB issues.',
    description:
      'Step-by-step AC repair in Chennai for residential and commercial Split & Window ACs: water dripping, unusual noise, PCB faults, capacitor issues, and AC compressor replacement.',
    highlights: [
      'Compressor replacement, capacitor & PCB repair',
      'Indoor water dripping & drain block fix',
      'Honest explanation before any repair work',
    ],
    image: '/images/ref-ac-repair-pcb.jpg',
    imageAlt: 'Technician diagnosing AC PCB and compressor wiring for AC repair in Chennai',
    relatedBlogSlug: 'why-split-ac-drips-water-indoors-chennai-homes',
    relatedBlogTitle: 'Why Water Drips from AC Indoor Unit',
    iconKey: 'repair',
  },
  {
    id: 'ac-maintenance',
    title: 'AC Maintenance & AMC',
    category: 'Maintenance',
    shortSummary:
      'AC maintenance and AC AMC packages in Chennai starting from Rs. 1,599.',
    description:
      'Preventive AC maintenance in Chennai and Annual Maintenance Contracts (AC AMC packages in Chennai) for homes and businesses, covering scheduled cleaning, drain flushing, and priority support.',
    highlights: [
      'Scheduled Split & Window AC maintenance',
      'Electrical terminal, capacitor & fan check',
      'AC AMC packages starting from Rs. 1,599',
    ],
    image: '/images/ref-ac-filter-clean.jpg',
    imageAlt: 'Technician performing preventive AC maintenance in South Chennai',
    relatedBlogSlug: 'why-ac-amc-annual-maintenance-worth-it-chennai',
    relatedBlogTitle: 'Is AC AMC Worth It in Chennai?',
    iconKey: 'maintenance',
  },
  {
    id: 'ac-inspection',
    title: 'AC Inspection',
    category: 'Maintenance',
    shortSummary: 'Complete checkup before summer, shifting, or buying a used AC.',
    description:
      'Detailed health check of your AC unit with plain-language advice on cleaning, servicing, or repairs actually needed.',
    highlights: [
      'Full indoor & outdoor unit checkup',
      'Gas pressure & cooling output check',
      'Simple, straightforward recommendation',
    ],
    image: '/images/ref-ac-technician-smile.png',
    imageAlt: 'Friendly AC technician inspecting an AC unit',
    relatedBlogSlug: 'split-ac-not-cooling-properly-checklist',
    relatedBlogTitle: 'AC Not Cooling? 5 Quick Checks',
    iconKey: 'inspection',
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    title: 'AC Specialists',
    subtitle: 'Focused on reliable AC installation and care',
  },
  {
    title: 'Friendly Service',
    subtitle: 'Polite technicians who explain everything clearly',
  },
  {
    title: 'Honest Guidance',
    subtitle: 'Clear explanation before starting any work',
  },
  {
    title: 'Chennai Local Support',
    subtitle: 'Dependable doorstep service across Chennai',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Call or Send Enquiry',
    text: 'Call us directly or message on WhatsApp with your AC issue and Chennai area.',
  },
  {
    step: '2',
    title: 'Technician Visit',
    text: 'Our AC technician visits your location at a convenient time.',
  },
  {
    step: '3',
    title: 'Clear Check & Explanation',
    text: 'We inspect the AC unit and explain what service or repair is needed in plain words.',
  },
  {
    step: '4',
    title: 'Service & Cooling Test',
    text: 'Work is completed neatly, followed by a proper cooling and cleanliness check.',
  },
];

export const WHY_CHOOSE_REASONS = [
  {
    title: 'AC Expertise',
    text: 'We specialize in everyday air conditioners, keeping our work practical, careful, and reliable.',
  },
  {
    title: 'Respectful, Clear Visits',
    text: 'No confusing jargon or rushed visits. We speak clearly, work neatly around your space, and answer every question patiently.',
  },
  {
    title: 'Straightforward Process',
    text: 'From inspection to cleaning or repair, we tell you what your AC actually needs before going ahead.',
  },
  {
    title: 'Easy Phone & WhatsApp Contact',
    text: 'No complicated apps or account signups required. Simply call or send a quick WhatsApp message to reach us.',
  },
];

// Adapted from ServiceTree reference ("Common AC issues")
export const COMMON_AC_ISSUES = [
  {
    title: 'AC not cooling properly',
    detail: 'Often caused by dusty filters, dirty coils, low refrigerant gas, or outdoor unit airflow blocks.',
  },
  {
    title: 'Water dripping from indoor unit',
    detail: 'Usually due to a clogged condensate drain line or improper indoor unit slope.',
  },
  {
    title: 'Unusual sound or vibration',
    detail: 'Loose panels, dusty blower fans, or worn outdoor mounting rubbers can cause noise.',
  },
  {
    title: 'AC not turning on or tripping',
    detail: 'Could point to a faulty capacitor, sensor issue, or indoor/outdoor power connection fault.',
  },
  {
    title: 'Warm air or ice on pipes',
    detail: 'Common signs of low gas pressure, restricted airflow, or coil icing that need inspection.',
  },
  {
    title: 'Musty smell when AC starts',
    detail: 'Dust and moisture buildup inside filters and cooling fins solved by proper AC cleaning.',
  },
];

// Adapted from AtoZ Service World reference ("Frequently Asked Questions")
export const SERVICE_FAQS = [
  {
    question: 'Do you service ACs across Chennai?',
    answer:
      'Yes. VR AC Technicians focuses on AC servicing, installation, and repairs across Chennai neighbourhoods. Call or message us with your locality to confirm visit timing.',
  },
  {
    question: 'What happens during an AC Inspection?',
    answer:
      'Our technician checks the indoor unit, filters, cooling coils, drain line, outdoor unit, and cooling performance, then explains clearly whether cleaning, gas top-up, or repair is needed.',
  },
  {
    question: 'Do I need to book through an app or create an account?',
    answer:
      'No. You can simply call us directly, send a WhatsApp message, or fill in the short Name and Phone form on our Contact Us page.',
  },
  {
    question: 'How often should an AC get general service or cleaning?',
    answer:
      'For regular use in Chennai’s warm climate, cleaning filters periodically and getting a proper AC general service before peak summer helps keep cooling steady and airflow fresh.',
  },
  {
    question: 'Will the technician explain the issue before doing repairs?',
    answer:
      'Yes. We always inspect the AC first and explain the problem and required work clearly before proceeding.',
  },
  {
    question: 'Do you offer AC AMC in Chennai for homes and offices?',
    answer:
      'Yes. Our AC AMC coverage in Chennai starts from Rs. 1,599 and includes scheduled preventive cleaning, drain flushing, electrical checks, and priority support.',
  },
];

// South Chennai priority service areas + wider Chennai coverage
export const CHENNAI_LOCALITIES = [
  'Madipakkam',
  'Pallikaranai',
  'Keelkattalai',
  'Velachery',
  'Medavakkam',
  'Adambakkam',
  'Selayur',
  'Tambaram',
  'Adyar',
  'Anna Nagar',
  'T. Nagar',
  'Porur',
];
