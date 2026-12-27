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
  faqs?: {
    question: string;
    answer: string;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'when-to-service-split-ac-in-chennai-summer',
    title: 'When Should You Service Your AC Before Chennai Summer?',
    seoTitle:
      'AC Service Before Summer in Chennai | Best Time & Checklist | VR AC Technicians',
    metaDescription:
      'Learn the best time to schedule AC service before summer in Chennai, why pre-summer cleaning saves EB bills, and what a complete AC checkup covers.',
    keywords: [
      'ac service before summer',
      'AC service Chennai',
      'AC general service Chennai',
      'when to service AC in Chennai',
      'AC maintenance Chennai',
      'AC cleaning Chennai',
    ],
    category: 'Seasonal Maintenance',
    readTime: '4 min read',
    publishedLabel: 'AC Care Guide',
    image: '/images/ref-ac-filter-clean.jpg',
    imageAlt: 'Technician removing and cleaning an AC air filter in Chennai',
    excerpt:
      'Chennai heat and coastal humidity make your AC work hard for most of the year. Servicing it before peak summer prevents weak cooling and sudden breakdowns.',
    relatedServiceId: 'ac-general-service',
    relatedServiceTitle: 'AC General Service',
    sections: [
      {
        heading: 'Why Pre-Summer AC Servicing Matters in Chennai',
        paragraphs: [
          'In Chennai, temperatures rise quickly from late February onward, and coastal humidity adds extra load on air conditioners. During cooler months or periods of lighter use, fine dust settles onto indoor filters, cooling coils, and outdoor condenser fins.',
          'When you turn the AC back on every afternoon without a routine checkup, trapped dust blocks airflow. The compressor runs longer to cool the same room, leading to uneven cooling and higher electricity bills.',
        ],
      },
      {
        heading: 'Clear Signs Your AC Needs General Service',
        paragraphs: [
          'You do not have to wait for your AC to stop working completely. Look out for these everyday signs:',
        ],
        bullets: [
          'Airflow feels weak even when the fan speed is set to high.',
          'The room takes noticeably longer to cool down in the afternoon.',
          'A dusty or damp smell appears for the first few minutes after switching on.',
          'The outdoor unit sounds louder or vibrates more than usual.',
        ],
      },
      {
        heading: 'What a Proper AC General Service Covers',
        paragraphs: [
          'A thorough general service goes beyond wiping the front plastic cover. An AC technician should wash the mesh filters, clear dust from the indoor cooling coil and blower wheel, flush the condensate drain pipe so water flows outside properly, and check the outdoor condenser unit and electrical connections.',
          'Scheduling a simple pre-summer inspection also helps spot loose wiring or early refrigerant drops before peak April and May heat arrives.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When should I do AC service before summer in Chennai?',
        answer:
          'February to mid-March is the ideal window for AC service before summer in Chennai, before peak heat and technician waitlists begin.',
      },
      {
        question: 'Does AC service before summer reduce electricity bills?',
        answer:
          'Yes. Removing dust from indoor coils and outdoor condenser fins restores airflow so the compressor cools the room faster and draws less power.',
      },
    ],
  },
  {
    slug: 'why-split-ac-drips-water-indoors-chennai-homes',
    title: 'Why Water Is Dripping from Split AC Indoor Unit? Causes and Fixes',
    seoTitle:
      'Why Water Drops from Split AC Indoor Unit? 6 Causes & Fixes | VR AC Technicians',
    metaDescription:
      'Water dripping, falling, or droplets coming from your split AC indoor unit inside the room? See the main causes, safe checks, and fast Chennai repair.',
    keywords: [
      'water dripping from split ac indoor unit',
      'why water drops from ac',
      'ac dripping water inside',
      'water droplets from ac',
      'water drops from ac indoor unit',
      'water is coming from ac indoor unit',
      'water falling from ac indoor unit',
      'ac water dripping inside room',
      'water from ac indoor unit',
      'why water is coming from ac indoor unit',
      'why does water leak from ac indoor unit',
      'why water leaks from ac indoor unit',
      'why split ac indoor unit leaking water',
      'AC drain pipe cleaning Chennai',
    ],
    category: 'Troubleshooting',
    readTime: '4 min read',
    publishedLabel: 'AC Care Guide',
    image: '/images/ref-ac-blower-clean.jpg',
    imageAlt: 'Cleaned indoor AC blower channel and condensate drain tray',
    excerpt:
      'Water dripping down the wall from your indoor AC unit is one of the most common problems in humid Chennai weather. Here is why it happens and how it is fixed safely.',
    relatedServiceId: 'ac-repair-troubleshooting',
    relatedServiceTitle: 'AC Repair & Troubleshooting',
    sections: [
      {
        heading: 'How Indoor Condensation Forms in Humid Weather',
        paragraphs: [
          'Every AC removes moisture from warm room air while cooling it. That water collects in a tray behind the indoor cooling coil and travels outside through a flexible drain pipe.',
          'Because Chennai air stays humid throughout the year, your indoor unit produces steady condensation every time it runs. If anything interrupts that drain path, water overflows down the wall or from the front louvre.',
        ],
      },
      {
        heading: 'Common Reasons an AC Leaks Water Indoors',
        paragraphs: [
          'In AC units, indoor water dripping almost always comes down to one of these causes:',
        ],
        bullets: [
          'Clogged condensate drain pipe: Dust and algae buildup inside the drain line block water from flowing outside.',
          'Dirty air filters or cooling coils: Blocked airflow can cause ice to form on the coil, which melts and overflows when the compressor cycles off.',
          'Cracked or tilted drain tray: If the indoor wall bracket has shifted slightly, water pools at one corner instead of draining out.',
          'Low refrigerant gas: Low pressure can freeze the indoor evaporator coil and lead to sudden dripping.',
        ],
      },
      {
        heading: 'Safe Checks Before Calling an AC Technician',
        paragraphs: [
          'Switch off the AC from the wall socket if water is dripping near electrical switches or furniture. You can safely lift the front flap to check whether the removable dust filters are visibly clogged and rinse them gently with plain water.',
          'If water is still coming from the AC indoor unit after cleaning the filters, avoid poking wires into the drain pipe yourself. An AC technician can flush the drain line cleanly, clear water droplets from the blower channel, check coil icing, and inspect gas pressure in one visit.',
        ],
      },
      {
        heading: 'Why Water Droplets Spray from the Front Vent',
        paragraphs: [
          'Sometimes water is not pouring down the wall, and instead fine water droplets blow out from the indoor unit vent into the room. This usually happens when dust coats the indoor blower wheel or evaporator fins, causing condensation to fling off the spinning fan instead of sliding into the drain tray.',
          'A proper deep coil and blower wash clears the hydrophobic grime so condensation drains smoothly outside again.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why is water dripping from my split AC indoor unit?',
        answer:
          'The most common causes are a clogged condensate drain pipe, dirty indoor air filters or cooling coils, a tilted drain tray, or low refrigerant gas causing coil ice to melt indoors.',
      },
      {
        question: 'Why are water droplets falling from my AC inside the room?',
        answer:
          'When dust and algae build up on the cooling fins or blower wheel, condensation cannot slide into the drain pan and instead drips or sprays as water droplets from the front vent.',
      },
      {
        question: 'Why does water leak from an AC indoor unit even after cleaning filters?',
        answer:
          'If filters are clean, the blockage is usually deeper inside the condensate drain pipe, the back drain tray, or caused by ice melting from low refrigerant gas pressure.',
      },
      {
        question: 'Is it safe to run an AC when water is coming from the indoor unit?',
        answer:
          'It is best to switch the AC off at the mains if water is dripping near a wall socket, TV, or wooden furniture, and book a drain flush and inspection.',
      },
    ],
  },
  {
    slug: 'split-ac-not-cooling-properly-checklist',
    title: 'AC Running But Not Cooling Well? 5 Things You Can Check First',
    seoTitle:
      'AC Not Cooling Properly in Chennai | AC Checkup Guide | VR AC Technicians',
    metaDescription:
      'Is your AC running in Chennai without cooling the room? Review 5 safe checks before booking AC gas refilling or repair.',
    keywords: [
      'AC not cooling properly Chennai',
      'AC gas refilling Chennai',
      'AC inspection Chennai',
      'AC repair Chennai',
    ],
    category: 'Cooling Tips',
    readTime: '3 min read',
    publishedLabel: 'AC Care Guide',
    image: '/images/ref-ac-indoor-repair.jpg',
    imageAlt: 'AC technician inspecting an indoor AC cooling coil assembly',
    excerpt:
      'When your AC blows warm or lukewarm air, the cause is not always a major part failure. Check these five simple things before booking a repair visit.',
    relatedServiceId: 'ac-inspection',
    relatedServiceTitle: 'AC Inspection',
    sections: [
      {
        heading: '5 Safe Checks Before Calling a Technician',
        paragraphs: [
          'Before assuming your AC needs expensive repairs, take two minutes to verify these basic items:',
        ],
        bullets: [
          '1. Check the remote mode: Make sure the remote is set to Cool (snowflake icon), not Fan or Dry mode, and set between 22°C and 25°C.',
          '2. Inspect the indoor dust filters: Thick dust across the mesh stops cold air from leaving the indoor unit.',
          '3. Check if the outdoor unit fan is spinning: Look safely from your window or balcony to see if the outdoor unit starts within a few minutes.',
          '4. Keep windows and curtains closed: Direct afternoon sunlight in Chennai rooms adds heavy heat load.',
          '5. Check outdoor airflow space: Objects stacked right in front of the outdoor fan trap hot air.',
        ],
      },
      {
        heading: 'When It Is Time for a Professional Inspection',
        paragraphs: [
          'If the remote settings and filters are fine, yet the indoor unit blows room-temperature air or the outdoor unit keeps tripping off, a technician should test the capacitor, PCB sensors, and refrigerant gas pressure.',
          'A straightforward AC Inspection identifies whether your unit simply needs deep coil cleaning, an electrical part replacement, or a leak check and gas refill.',
        ],
      },
    ],
  },
  {
    slug: 'ac-gas-refilling-signs-r32-r410a-chennai',
    title: 'Signs Your AC Needs Gas Refilling (and Why Leak Checking Comes First)',
    seoTitle:
      'AC Gas Refilling in Chennai | R32 & R410A Guide | VR AC Technicians',
    metaDescription:
      'Know the real signs of low AC refrigerant gas, why refilling without fixing leaks wastes money, and how R32 and R410A gas checks work in Chennai.',
    keywords: [
      'AC gas refilling Chennai',
      'AC gas leak check Chennai',
      'R32 gas refill Chennai',
      'R410A AC gas refilling',
      'AC not cooling low gas',
    ],
    category: 'Gas & Cooling',
    readTime: '4 min read',
    publishedLabel: 'Cooling Guide',
    image: '/images/ref-ac-outdoor-install.jpg',
    imageAlt: 'Technician inspecting an outdoor AC condenser unit in Chennai',
    excerpt:
      'An AC does not consume refrigerant like fuel. If gas is low, there is a leak that should be tested and sealed before refilling.',
    relatedServiceId: 'ac-gas-refilling',
    relatedServiceTitle: 'AC Gas Refilling',
    sections: [
      {
        heading: 'Common Signs of Low Refrigerant Gas',
        paragraphs: [
          'Unlike a vehicle, an air conditioner runs in a closed loop. Under normal conditions, refrigerant gas does not finish on its own. When cooling drops due to low gas, you will usually notice:',
        ],
        bullets: [
          'Ice or frost forming on the indoor copper pipes or cooling coil.',
          'The outdoor compressor runs continuously without cooling the room.',
          'A faint hissing sound near the flare nuts or indoor evaporator.',
          'Air coming from the indoor vent feels only slightly cool or room-temperature.',
        ],
      },
      {
        heading: 'Why Leak Testing Always Comes Before Gas Top-Up',
        paragraphs: [
          'Simply topping up R32, R410A, or R22 gas without finding the leak only gives temporary cooling for a few weeks. Common leak points in Chennai homes include corroded U-bends, loose flare joints, and pinholes from coastal humidity.',
          'A proper service uses nitrogen pressure testing or soap-solution checks to seal the leak first, vacuums the copper line, and then charges the exact pressure specified for your AC model.',
        ],
      },
    ],
  },
  {
    slug: 'why-ac-amc-annual-maintenance-worth-it-chennai',
    title: 'Is an AC Annual Maintenance Contract (AMC) Worth It in Chennai?',
    seoTitle:
      'AC AMC in Chennai | Annual AC Maintenance Guide | VR AC Technicians',
    metaDescription:
      'Find out what an AC Annual Maintenance Contract covers in Chennai, how scheduled servicing lowers power bills, and when AMC makes sense for homes.',
    keywords: [
      'AC AMC Chennai',
      'AC annual maintenance contract Chennai',
      'AC maintenance service Chennai',
      'AC servicing plans Chennai',
      'VR AC Technicians AMC',
    ],
    category: 'Annual Care',
    readTime: '4 min read',
    publishedLabel: 'AMC Guide',
    image: '/images/ref-ac-service-team.jpg',
    imageAlt: 'VR AC Technicians performing scheduled AC maintenance',
    excerpt:
      'With Chennai running ACs 8 to 10 months a year, scheduled AMC visits keep cooling steady and help avoid expensive summer breakdowns.',
    relatedServiceId: 'ac-maintenance',
    relatedServiceTitle: 'AC Maintenance',
    sections: [
      {
        heading: 'Why Chennai Homes Benefit from Scheduled AC Maintenance',
        paragraphs: [
          'In cooler cities, an AC might only run for three months a year. In Chennai, warm nights and humid afternoons mean most families use their AC almost year-round.',
          'Scheduled preventive visits clear out dust buildup, flush the drain line before water leaks start, and catch weak capacitors before they fail during peak April or May heat.',
        ],
      },
      {
        heading: 'What Regular AC AMC Coverage Includes',
        paragraphs: [
          'Consistent preventive care focuses on keeping airflow, drainage, and electrical health in check:',
        ],
        bullets: [
          'Routine indoor filter, coil, and blower cleaning.',
          'Outdoor condenser fin washing for faster heat release.',
          'Drain tray and pipe flushing to prevent indoor water dripping.',
          'Gas pressure, ampere draw, and electrical terminal checks.',
          'Priority technician support when an unexpected cooling issue comes up.',
        ],
      },
    ],
  },
  {
    slug: 'foul-smell-from-ac-causes-and-deep-cleaning',
    title: 'Musty or Bad Smell from Your AC? Causes and How Deep Cleaning Fixes It',
    seoTitle:
      'Bad Smell from AC in Chennai | Deep AC Cleaning | VR AC Technicians',
    metaDescription:
      'Discover why your AC blows musty, damp, or burning smells in humid Chennai weather and how deep coil and blower cleaning removes odor at the source.',
    keywords: [
      'AC bad smell Chennai',
      'AC deep cleaning Chennai',
      'AC foam jet cleaning Chennai',
      'musty smell from AC',
      'AC coil cleaning Chennai',
    ],
    category: 'Cleaning & Hygiene',
    readTime: '3 min read',
    publishedLabel: 'Air Quality',
    image: '/images/ref-ac-coil-clean.png',
    imageAlt: 'Deep cleaning of indoor AC cooling coils',
    excerpt:
      'Moisture trapped inside dusty blower wheels and cooling coils creates musty odors. Deep cleaning clears the buildup for fresher indoor air.',
    relatedServiceId: 'ac-cleaning',
    relatedServiceTitle: 'AC Cleaning',
    sections: [
      {
        heading: 'Why Odors Build Up Inside Chennai ACs',
        paragraphs: [
          'Because Chennai air carries high moisture, the inside of an indoor AC unit stays damp after every cooling cycle. When household dust mixes with condensation on the evaporator fins and blower drum, mild mold and biofilm form.',
          'Spraying room freshener only masks the odor for an hour. The smell returns as soon as the blower pushes air across the damp coil again.',
        ],
      },
      {
        heading: 'How Deep Cleaning Solves Odor Problems',
        paragraphs: [
          'A thorough cleaning reaches beyond the front plastic mesh:',
        ],
        bullets: [
          'Washable dust filters are scrubbed and dried completely.',
          'Cooling coils and blower blades are washed with protective jackets in place.',
          'The drain pan and condensate line are flushed to remove stagnant water.',
          'Tip: Running the AC in Fan mode for 10 minutes before switching off helps dry internal moisture.',
        ],
      },
    ],
  },
  {
    slug: 'ac-making-noise-or-vibrating-chennai-guide',
    title: 'Why Your AC Makes Rattling, Buzzing, or Humming Noises',
    seoTitle:
      'AC Noise & Vibration Repair in Chennai | VR AC Technicians',
    metaDescription:
      'Identify what rattling, buzzing, whistling, or loud humming sounds from your indoor or outdoor AC unit mean and when to book an AC repair check.',
    keywords: [
      'AC noise repair Chennai',
      'AC vibration fix Chennai',
      'AC troubleshooting Chennai',
      'outdoor AC unit loud noise',
      'AC repair service Chennai',
    ],
    category: 'Troubleshooting',
    readTime: '4 min read',
    publishedLabel: 'Repair Guide',
    image: '/images/ref-ac-blower-clean.jpg',
    imageAlt: 'Technician checking indoor AC blower alignment and cleanliness',
    excerpt:
      'Unusual rattling or buzzing from your AC is an early warning of loose screws, unbalanced blower dust, or failing fan bearings.',
    relatedServiceId: 'ac-repair-troubleshooting',
    relatedServiceTitle: 'AC Repair & Troubleshooting',
    sections: [
      {
        heading: 'Matching the Sound to the Likely Cause',
        paragraphs: [
          'Different AC noises point to very different issues. Listening carefully helps explain what is happening:',
        ],
        bullets: [
          'Rattling or vibration: Loose front panel, worn wall bracket rubber pads, or uneven dust packed onto the indoor blower wheel.',
          'Loud buzzing or humming: Failing compressor capacitor, loose electrical contactor, or debris touching the outdoor fan blade.',
          'Squealing or grinding: Dry fan motor bearings inside either the indoor blower or outdoor condenser fan.',
          'Gurgling or bubbling: Partial blockage in the condensate drain line or refrigerant flow noise.',
        ],
      },
      {
        heading: 'Why Fixing Noises Early Saves Parts',
        paragraphs: [
          'Running a vibrating outdoor unit or a tight fan motor for weeks puts extra strain on copper joints and electrical windings. A quick inspection tightens mounts, balances airflow, and replaces worn bearings before larger parts fail.',
        ],
      },
    ],
  },
  {
    slug: 'inverter-ac-pcb-and-voltage-protection-chennai',
    title: 'How Voltage Fluctuations Affect Inverter AC PCBs in Chennai',
    seoTitle:
      'Inverter AC PCB Repair in Chennai | Voltage Care | VR AC Technicians',
    metaDescription:
      'Learn why Chennai power fluctuations damage inverter AC outdoor PCBs, common error signs, and how proper earthing and stabilizers protect your AC.',
    keywords: [
      'inverter AC PCB repair Chennai',
      'AC PCB troubleshooting Chennai',
      'AC not turning on Chennai',
      'AC stabilizer Chennai',
      'AC repair Chennai',
    ],
    category: 'Electrical & PCB',
    readTime: '4 min read',
    publishedLabel: 'Technical Care',
    image: '/images/ref-ac-repair-pcb.jpg',
    imageAlt: 'Technician inspecting an AC circuit board and wiring',
    excerpt:
      'Inverter ACs rely on sensitive indoor and outdoor circuit boards. Sudden voltage spikes and poor earthing are top causes of PCB faults in Chennai.',
    relatedServiceId: 'ac-repair-troubleshooting',
    relatedServiceTitle: 'AC Repair & Troubleshooting',
    sections: [
      {
        heading: 'Why Inverter ACs Are Sensitive to Power Quality',
        paragraphs: [
          'Unlike older fixed-speed ACs, modern inverter ACs use electronic power boards (PCBs) in both the indoor and outdoor units to control compressor speed.',
          'During peak summer evenings in Chennai, sudden voltage drops, phase switches, or power cuts followed by high-voltage surges can stress capacitors, relays, and IPM modules on the outdoor PCB.',
        ],
      },
      {
        heading: 'Simple Ways to Protect Your AC PCB',
        paragraphs: [
          'You can reduce the chance of costly board repairs with a few practical precautions:',
        ],
        bullets: [
          'Wait 3 to 5 minutes before restarting the AC after a power cut.',
          'Use a dedicated AC voltage stabilizer rated for your tonnage if your street experiences frequent fluctuations.',
          'Have your technician check home earthing and MCB connections during annual servicing.',
          'Keep the outdoor PCB compartment clean and sealed from lizards, ants, and rainwater.',
        ],
      },
    ],
  },
  {
    slug: 'ac-installation-height-copper-pipe-drain-tips',
    title: 'Proper AC Installation Tips: Indoor Height, Copper Piping, and Drain Slope',
    seoTitle:
      'AC Installation Best Practices in Chennai | VR AC Technicians',
    metaDescription:
      'Planning a new AC installation or shifting in Chennai? Learn why indoor mounting height, insulated copper piping, and vacuuming matter.',
    keywords: [
      'AC installation Chennai',
      'AC uninstallation Chennai',
      'AC shifting Chennai',
      'AC copper pipe insulation',
      'AC mounting height',
    ],
    category: 'Installation',
    readTime: '4 min read',
    publishedLabel: 'Installation Guide',
    image: '/images/ref-ac-indoor-repair.jpg',
    imageAlt: 'Technician mounting and inspecting an indoor AC unit',
    excerpt:
      'Half of future AC cooling and water-leak problems start during rushed installation. Level mounting, drain slope, and vacuuming make all the difference.',
    relatedServiceId: 'split-ac-installation',
    relatedServiceTitle: 'AC Installation',
    sections: [
      {
        heading: 'What Makes an AC Installation Last Without Leaks',
        paragraphs: [
          'Whether you are installing a brand-new AC or shifting an existing unit to a new home in Chennai, careful setup protects both cooling performance and wall paint:',
        ],
        bullets: [
          'Spirit-level mounting: Keeps the indoor drain tray level so water flows smoothly to the outlet.',
          'Continuous downward drain slope: Prevents water pooling inside the pipe and dripping back indoors.',
          'Proper clearance: Leave space above the indoor unit for air intake and around the outdoor condenser for hot air exhaust.',
          'Thick copper pipe insulation: Stops condensation dripping along the wall and preserves cooling efficiency.',
        ],
      },
      {
        heading: 'Never Skip Vacuuming During Installation',
        paragraphs: [
          'Using a vacuum pump removes air and moisture from the copper lines before releasing refrigerant gas. Skipping this step leaves moisture inside the system, reducing cooling efficiency and shortening compressor life.',
        ],
      },
    ],
  },
  {
    slug: 'coastal-humidity-ac-coil-corrosion-chennai',
    title: 'Protecting Your AC Outdoor Unit from Chennai Coastal Humidity and Salt Air',
    seoTitle:
      'AC Outdoor Unit Care in Chennai Coastal Weather | VR AC Technicians',
    metaDescription:
      'Coastal air in Chennai areas like Adyar, Besant Nagar, ECR, and Mylapore speeds up condenser rust. Learn practical steps to protect your AC.',
    keywords: [
      'AC service Adyar',
      'AC repair Mylapore',
      'AC outdoor unit rust Chennai',
      'AC condenser cleaning Chennai',
      'coastal AC maintenance Chennai',
    ],
    category: 'Chennai Climate',
    readTime: '3 min read',
    publishedLabel: 'Local Care',
    image: '/images/ref-ac-hero.jpg',
    imageAlt: 'Technician servicing an AC unit in Chennai',
    excerpt:
      'Salt-laden sea breeze in coastal Chennai accelerates fin corrosion and rust on outdoor stands. Periodic rinsing and inspection keep units healthy.',
    relatedServiceId: 'ac-maintenance',
    relatedServiceTitle: 'AC Maintenance',
    sections: [
      {
        heading: 'How Chennai Sea Breeze Affects Outdoor Units',
        paragraphs: [
          'Homes near Besant Nagar, Adyar, Thiruvanmiyur, Mylapore, and along ECR face higher salt moisture in the air. Over time, salt deposits cling to outdoor aluminum fins and steel mounting brackets.',
          'This buildup traps heat, forces the compressor to draw higher current, and weakens outdoor brackets if left unchecked.',
        ],
      },
      {
        heading: 'Practical Protection Tips',
        paragraphs: [
          'A few simple habits extend outdoor unit life in coastal neighborhoods:',
        ],
        bullets: [
          'Schedule gentle water-wash cleaning of outdoor condenser fins every 4 to 6 months.',
          'Inspect outdoor wall brackets for rust once a year and repaint or replace corroded bolts.',
          'Ensure rainwater does not pool directly under the outdoor unit base.',
          'Check copper flare nuts and insulation sleeves where pipes enter the wall.',
        ],
      },
    ],
  },
  {
    slug: 'ac-electricity-bill-too-high-tips-chennai',
    title: 'Why Your AC Electricity Bill Spikes in Summer and How to Reduce It',
    seoTitle:
      'Reduce AC Electricity Bill in Chennai Summer | VR AC Technicians',
    metaDescription:
      'High EB bill from running your AC in Chennai? Learn how dirty filters, low gas, and thermostat habits affect power consumption and how to cut costs.',
    keywords: [
      'AC electricity bill high Chennai',
      'save power AC Chennai',
      'AC cooling efficiency Chennai',
      'AC general service Chennai',
      'best AC temperature Chennai',
    ],
    category: 'Energy Saving',
    readTime: '4 min read',
    publishedLabel: 'Efficiency Tips',
    image: '/images/ref-ac-filter-mesh.png',
    imageAlt: 'Clean AC air filter mesh for efficient airflow',
    excerpt:
      'Dusty coils and setting the remote to 18°C force your compressor to run non-stop. Simple maintenance and 24°C settings noticeably lower your EB bill.',
    relatedServiceId: 'ac-general-service',
    relatedServiceTitle: 'AC General Service',
    sections: [
      {
        heading: 'Why Dirty ACs Use More Electricity',
        paragraphs: [
          'When indoor filters and outdoor condenser fins are coated with dust, heat exchange slows down. Your AC still runs at full power, but takes much longer to reach the set temperature.',
          'Even a single seasonal general service restores smooth airflow and helps the compressor cycle off properly once the room cools.',
        ],
      },
      {
        heading: 'Everyday Habits That Lower Your EB Bill',
        paragraphs: [
          'Combine routine servicing with these simple daily habits:',
        ],
        bullets: [
          'Set the temperature to 24°C or 25°C instead of 16°C–18°C.',
          'Use a ceiling fan on low speed to circulate cool air evenly across the room.',
          'Draw curtains on west-facing windows during afternoon sun.',
          'Rinse the removable indoor dust filters gently every 3 to 4 weeks during heavy summer use.',
        ],
      },
    ],
  },
  {
    slug: 'vrf-technician-service-repair-chennai',
    title: 'VRF AC Technician Services in Chennai: Maintenance, Error Codes & Repair',
    seoTitle:
      'VRF Technician in Chennai | VRF AC Service & Repair | VR AC Technicians',
    metaDescription:
      'Looking for an experienced VRF technician in Chennai? Learn what VRF AC preventive servicing, PCB diagnostics, drain checks, and gas leak testing cover.',
    keywords: [
      'vrf technician',
      'VRF technician Chennai',
      'VRF AC service Chennai',
      'VRF AC repair Chennai',
      'VRV AC technician Chennai',
    ],
    category: 'VRF & Commercial Care',
    readTime: '4 min read',
    publishedLabel: 'VRF Guide',
    image: '/images/ref-ac-repair-pcb.jpg',
    imageAlt: 'VRF AC technician inspecting electronic control board and sensors',
    excerpt:
      'VRF systems connect multiple indoor units to a single outdoor condenser network. Proper VRF technician diagnostics keep multi-zone cooling balanced.',
    relatedServiceId: 'ac-repair-troubleshooting',
    relatedServiceTitle: 'AC Repair & Troubleshooting',
    sections: [
      {
        heading: 'Why VRF Systems Need a Trained VRF Technician',
        paragraphs: [
          'Unlike single-room ACs, Variable Refrigerant Flow (VRF) systems use electronic expansion valves, multi-branch copper headers, communication wiring, and inverter compressor banks to cool multiple rooms or office zones at once.',
          'When one indoor unit shows an error code, leaks water, or loses cooling, a VRF technician checks both the individual indoor unit and the shared outdoor condenser communication and pressure balance.',
        ],
      },
      {
        heading: 'Key Checks in VRF AC Servicing and Troubleshooting',
        paragraphs: [
          'Routine VRF servicing prevents downtime across connected rooms:',
        ],
        bullets: [
          'Cleaning indoor cassette, ducted, or wall-mounted filters, coils, and condensate pumps.',
          'Checking communication bus wiring and indoor/outdoor PCB error logs.',
          'Inspecting electronic expansion valves (EEV) and branch pipe insulation.',
          'Testing refrigerant pressure, nitrogen leak checks, and outdoor condenser airflow.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When should I call a VRF technician in Chennai?',
        answer:
          'Call a VRF technician if multiple indoor units lose cooling together, an indoor cassette drips water, or the controller displays a communication or inverter error code.',
      },
      {
        question: 'Do VRF indoor units need regular drain and filter cleaning?',
        answer:
          'Yes. Because VRF indoor units run for long hours, clogged drain pumps and dusty coils are the most common causes of indoor water leakage and weak airflow.',
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
