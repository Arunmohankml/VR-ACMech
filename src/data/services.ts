export interface AcServiceItem {
  id: string;
  title: string;
  category: 'Installation' | 'Cleaning & Care' | 'Repair & Gas' | 'Maintenance';
  shortSummary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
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
    title: 'Split AC Installation',
    category: 'Installation',
    shortSummary: 'Safe, level indoor & outdoor unit mounting for new or shifted split ACs.',
    description:
      'Proper mounting, copper piping connection, drain pipe setup, and cooling check so your split AC runs quietly and efficiently at home.',
    highlights: [
      'Secure wall-bracket mounting & alignment',
      'Indoor-to-outdoor piping & wiring check',
      'Cooling & water-drainage test after setup',
    ],
    image: '/images/ref-ac-outdoor-install.jpg',
    imageAlt: 'Technician mounting and connecting an outdoor split AC condenser unit',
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
    imageAlt: 'Careful disconnection and handling of an indoor split AC unit',
    iconKey: 'uninstall',
  },
  {
    id: 'ac-general-service',
    title: 'AC General Service',
    category: 'Cleaning & Care',
    shortSummary: 'Routine seasonal servicing to keep your home AC fresh and steady.',
    description:
      'Thorough routine checkup of filters, cooling coils, drain line, and airflow to restore smooth cooling and prevent sudden breakdowns.',
    highlights: [
      'Air filter & front panel wash',
      'Indoor coil & drain tray clearing',
      'Airflow & cooling temperature check',
    ],
    image: '/images/ref-ac-service-team.jpg',
    imageAlt: 'Technicians servicing an indoor split AC cooling assembly',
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
    imageAlt: 'Clean split AC air filter mesh inside an indoor unit',
    iconKey: 'cleaning',
  },
  {
    id: 'ac-gas-refilling',
    title: 'AC Gas Refilling',
    category: 'Repair & Gas',
    shortSummary: 'Leak checking and refrigerant top-up when cooling drops.',
    description:
      'Pressure testing, leak identification, and careful refrigerant refilling when your split AC blows warm air or freezes up.',
    highlights: [
      'Pressure & copper joint leak check',
      'Proper refrigerant top-up / refilling',
      'Post-refill cooling performance check',
    ],
    image: '/images/ref-ac-coil-clean.png',
    imageAlt: 'Split AC cooling coil fins inspected for optimal cooling performance',
    iconKey: 'gas',
  },
  {
    id: 'ac-repair-troubleshooting',
    title: 'AC Repair & Troubleshooting',
    category: 'Repair & Gas',
    shortSummary: 'Clear diagnosis for cooling, noise, water-leak, or power faults.',
    description:
      'Step-by-step inspection and repair for split ACs that fail to turn on, drip water indoors, make unusual sounds, or stop cooling.',
    highlights: [
      'Power supply, sensor & PCB check',
      'Indoor water dripping & drain block fix',
      'Honest explanation before any repair work',
    ],
    image: '/images/ref-ac-repair-pcb.jpg',
    imageAlt: 'Open split AC indoor unit electrical control and coil assembly',
    iconKey: 'repair',
  },
  {
    id: 'ac-maintenance',
    title: 'AC Maintenance',
    category: 'Maintenance',
    shortSummary: 'Preventive care to keep your home AC dependable through Chennai summers.',
    description:
      'Scheduled preventive checks on electrical connections, thermostat response, coils, and outdoor units to avoid peak-summer trouble.',
    highlights: [
      'Electrical terminal & capacitor inspection',
      'Fan motor & vibration check',
      'Helps maintain steady power usage',
    ],
    image: '/images/ref-ac-filter-clean.jpg',
    imageAlt: 'Technician checking split AC filter during routine maintenance',
    iconKey: 'maintenance',
  },
  {
    id: 'home-ac-inspection',
    title: 'Home AC Inspection',
    category: 'Maintenance',
    shortSummary: 'Complete checkup before summer, shifting, or buying a used AC.',
    description:
      'Detailed health check of your residential AC unit with plain-language advice on cleaning, servicing, or repairs actually needed.',
    highlights: [
      'Full indoor & outdoor unit checkup',
      'Gas pressure & cooling output check',
      'Simple, straightforward recommendation',
    ],
    image: '/images/ref-ac-technician-smile.png',
    imageAlt: 'Friendly home AC technician inspecting a residential split AC',
    iconKey: 'inspection',
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    title: 'Home AC Specialists',
    subtitle: 'Focused on residential split ACs and family homes',
  },
  {
    title: 'Friendly Service',
    subtitle: 'Polite mechanics who explain everything clearly',
  },
  {
    title: 'Honest Guidance',
    subtitle: 'Clear explanation before starting any work',
  },
  {
    title: 'Chennai Local Support',
    subtitle: 'Dependable doorstep care across Chennai homes',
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
    title: 'Home Visit',
    text: 'Our home AC mechanic visits your residence at a convenient time.',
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
    title: 'Split AC & Home Focus',
    text: 'We specialize in everyday home and split air conditioners, keeping our work practical, careful, and suited to family residences.',
  },
  {
    title: 'Respectful, Senior-Friendly Visits',
    text: 'No confusing jargon or rushed visits. We speak clearly, work neatly around your furniture, and answer every question patiently.',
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

// Adapted from ServiceTree reference ("Common AC issues") for homeowner clarity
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
    question: 'Do you service split ACs at home across Chennai?',
    answer:
      'Yes. VR AC Mechanics focuses on residential split AC and home AC servicing across Chennai neighbourhoods. Call or message us with your locality to confirm visit timing.',
  },
  {
    question: 'What happens during a Home AC Inspection?',
    answer:
      'Our technician checks the indoor unit, filters, cooling coils, drain line, outdoor unit, and cooling performance, then explains clearly whether cleaning, gas top-up, or repair is needed.',
  },
  {
    question: 'Do I need to book through an app or create an account?',
    answer:
      'No. You can simply call us directly, send a WhatsApp message, or fill in the short Name and Phone form on our Contact Us page.',
  },
  {
    question: 'How often should a home split AC get general service or cleaning?',
    answer:
      'For regular household use in Chennai’s warm climate, cleaning filters periodically and getting a proper AC general service before peak summer helps keep cooling steady and airflow fresh.',
  },
  {
    question: 'Will the technician explain the issue before doing repairs?',
    answer:
      'Yes. We always inspect the AC first and explain the problem and required work clearly to the homeowner before proceeding.',
  },
];

// Adapted from AtoZ Service World reference ("Popular Localities in Chennai")
export const CHENNAI_LOCALITIES = [
  'Anna Nagar',
  'T. Nagar',
  'Adyar',
  'Velachery',
  'Mylapore',
  'Porur',
  'Tambaram',
  'OMR',
  'Nungambakkam',
  'Mogappair',
  'Ambattur',
  'Thiruvanmiyur',
];
