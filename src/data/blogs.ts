export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  readTime: string;
  publishedLabel: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  relatedServiceId: string;
  relatedServiceTitle: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'when-to-service-split-ac-in-chennai-summer',
    title: 'When Should You Service Your Split AC Before Chennai Summer?',
    seoTitle:
      'When to Service Your Split AC in Chennai | Home AC Care Guide | VR AC Mechanics',
    metaDescription:
      'Learn the best time to schedule split AC general service and filter cleaning in Chennai before peak summer heat arrives, and what a home checkup covers.',
    keywords: [
      'split AC service Chennai',
      'AC general service Chennai',
      'when to service AC in Chennai',
      'home AC maintenance Chennai',
      'AC cleaning Chennai',
    ],
    category: 'Seasonal Maintenance',
    readTime: '4 min read',
    publishedLabel: 'Homeowner Guide',
    image: '/images/ref-ac-filter-clean.jpg',
    imageAlt: 'Technician removing and cleaning a residential split AC air filter in Chennai',
    excerpt:
      'Chennai heat and coastal humidity make your home split AC work hard for most of the year. Servicing it before peak summer prevents weak cooling and sudden breakdowns.',
    relatedServiceId: 'ac-general-service',
    relatedServiceTitle: 'AC General Service',
    sections: [
      {
        heading: 'Why Pre-Summer AC Servicing Matters in Chennai',
        paragraphs: [
          'In Chennai, temperatures rise quickly from late February onward, and coastal humidity adds extra load on residential split air conditioners. During cooler months or periods of lighter use, fine household dust settles onto indoor filters, cooling coils, and outdoor condenser fins.',
          'When you turn the AC back on every afternoon without a routine checkup, trapped dust blocks airflow. The compressor runs longer to cool the same bedroom or living room, leading to uneven cooling and higher electricity bills.',
        ],
      },
      {
        heading: 'Clear Signs Your Split AC Needs General Service',
        paragraphs: [
          'You do not have to wait for your AC to stop working completely. Look out for these everyday signs at home:',
        ],
        bullets: [
          'Airflow feels weak even when the fan speed is set to high.',
          'The room takes noticeably longer to cool down in the afternoon.',
          'A dusty or damp smell appears for the first few minutes after switching on.',
          'The outdoor unit sounds louder or vibrates more than usual.',
        ],
      },
      {
        heading: 'What a Proper Home AC General Service Covers',
        paragraphs: [
          'A thorough general service goes beyond wiping the front plastic cover. A home AC mechanic should wash the mesh filters, clear dust from the indoor cooling coil and blower wheel, flush the condensate drain pipe so water flows outside properly, and check the outdoor condenser unit and electrical connections.',
          'Scheduling a simple pre-summer inspection also helps spot loose wiring or early refrigerant drops before peak April and May heat arrives.',
        ],
      },
    ],
  },
  {
    slug: 'why-split-ac-drips-water-indoors-chennai-homes',
    title: 'Why Is Your Split AC Dripping Water Inside the Room? Causes and Fixes',
    seoTitle:
      'Split AC Water Leaking Inside Room | Causes & Solutions in Chennai | VR AC Mechanics',
    metaDescription:
      'Discover why your wall-mounted split AC leaks water indoors in humid Chennai weather and when to call a home AC technician for drain cleaning or inspection.',
    keywords: [
      'AC water leaking inside room Chennai',
      'split AC dripping water fix',
      'AC drain pipe cleaning Chennai',
      'home AC repair Chennai',
    ],
    category: 'Troubleshooting',
    readTime: '4 min read',
    publishedLabel: 'Homeowner Guide',
    image: '/images/ref-ac-blower-clean.jpg',
    imageAlt: 'Cleaned indoor split AC blower channel and condensate drain tray',
    excerpt:
      'Water dripping down the wall from your indoor split AC unit is one of the most common problems in humid Chennai homes. Here is why it happens and how it is fixed safely.',
    relatedServiceId: 'ac-repair-troubleshooting',
    relatedServiceTitle: 'AC Repair & Troubleshooting',
    sections: [
      {
        heading: 'How Indoor Condensation Forms in Humid Weather',
        paragraphs: [
          'Every split AC removes moisture from warm room air while cooling it. That water collects in a tray behind the indoor cooling coil and travels outside through a flexible drain pipe.',
          'Because Chennai air stays humid throughout the year, your indoor unit produces steady condensation every time it runs. If anything interrupts that drain path, water overflows down the wall or from the front louvre.',
        ],
      },
      {
        heading: 'Common Reasons a Split AC Leaks Water Indoors',
        paragraphs: [
          'In residential homes, indoor water dripping almost always comes down to one of these causes:',
        ],
        bullets: [
          'Clogged condensate drain pipe: Dust and algae buildup inside the drain line block water from flowing outside.',
          'Dirty air filters or cooling coils: Blocked airflow can cause ice to form on the coil, which melts and overflows when the compressor cycles off.',
          'Cracked or tilted drain tray: If the indoor wall bracket has shifted slightly, water pools at one corner instead of draining out.',
          'Low refrigerant gas: Low pressure can freeze the indoor evaporator coil and lead to sudden dripping.',
        ],
      },
      {
        heading: 'Safe Checks Before Calling an AC Mechanic',
        paragraphs: [
          'Switch off the AC from the wall socket if water is dripping near electrical switches or wooden furniture. You can safely lift the front flap to check whether the removable dust filters are visibly clogged and rinse them gently with plain water.',
          'If the drip returns after cleaning the filters, avoid poking wires into the drain pipe yourself. A home AC technician can flush the drain line cleanly, check coil icing, and inspect gas pressure in one visit.',
        ],
      },
    ],
  },
  {
    slug: 'split-ac-not-cooling-properly-checklist',
    title: 'Split AC Running But Not Cooling Well? 5 Things Homeowners Can Check First',
    seoTitle:
      'Split AC Not Cooling Properly in Chennai | Home Checkup Guide | VR AC Mechanics',
    metaDescription:
      'Is your split AC running in Chennai without cooling the room? Review 5 safe homeowner checks before booking AC gas refilling or repair.',
    keywords: [
      'AC not cooling properly Chennai',
      'split AC gas refilling Chennai',
      'AC inspection Chennai',
      'split AC repair Chennai',
    ],
    category: 'Cooling Tips',
    readTime: '3 min read',
    publishedLabel: 'Homeowner Guide',
    image: '/images/ref-ac-indoor-repair.jpg',
    imageAlt: 'Home AC technician inspecting an indoor split AC cooling coil assembly',
    excerpt:
      'When your split AC blows warm or lukewarm air, the cause is not always a major part failure. Check these five simple things before booking a repair visit.',
    relatedServiceId: 'home-ac-inspection',
    relatedServiceTitle: 'Home AC Inspection',
    sections: [
      {
        heading: '5 Safe Checks Every Homeowner Can Do',
        paragraphs: [
          'Before assuming your AC needs expensive repairs, take two minutes to verify these basic items:',
        ],
        bullets: [
          '1. Check the remote mode: Make sure the remote is set to Cool (snowflake icon), not Fan or Dry mode, and set between 22°C and 25°C.',
          '2. Inspect the indoor dust filters: Thick dust across the mesh stops cold air from leaving the indoor unit.',
          '3. Check if the outdoor unit fan is spinning: Look safely from your window or balcony to see if the outdoor unit starts within a few minutes.',
          '4. Keep windows and curtains closed: Direct afternoon sunlight in Chennai rooms adds heavy heat load.',
          '5. Check outdoor airflow space: Clothes drying or objects stacked right in front of the outdoor fan trap hot air.',
        ],
      },
      {
        heading: 'When It Is Time for a Professional Inspection',
        paragraphs: [
          'If the remote settings and filters are fine, yet the indoor unit blows room-temperature air or the outdoor unit keeps tripping off, a technician should test the capacitor, PCB sensors, and refrigerant gas pressure.',
          'A straightforward Home AC Inspection identifies whether your split AC simply needs deep coil cleaning, an electrical part replacement, or a leak check and gas refill.',
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
