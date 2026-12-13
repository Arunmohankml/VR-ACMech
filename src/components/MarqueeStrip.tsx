import Link from 'next/link';

const MARQUEE_ITEMS = [
  { label: 'AC Installation', href: '/services#split-ac-installation' },
  { label: 'AC General Service', href: '/services#ac-general-service' },
  { label: 'Deep Filter & Coil Cleaning', href: '/services#ac-cleaning' },
  { label: 'AC Gas Refilling', href: '/services#ac-gas-refilling' },
  { label: 'AC Repair & Troubleshooting', href: '/services#ac-repair-troubleshooting' },
  { label: 'AC Inspection', href: '/services#ac-inspection' },
  { label: 'Anna Nagar', href: '/contact?area=Anna%20Nagar' },
  { label: 'T. Nagar', href: '/contact?area=T.%20Nagar' },
  { label: 'Adyar & Velachery', href: '/contact?area=Adyar' },
  { label: 'Mylapore & Tambaram', href: '/contact?area=Mylapore' },
];

/**
 * Restrained architectural marquee band for services and Chennai coverage.
 * Pauses cleanly on hover and disables motion under prefers-reduced-motion.
 */
export function MarqueeStrip() {
  return (
    <div
      aria-label="AC services and Chennai areas served"
      className="border-b border-sky-200 bg-gradient-to-r from-sky-50 via-cyan-50/70 to-sky-50 py-3.5"
    >
      <div className="vr-marquee-wrap">
        <div className="vr-marquee-track">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-7 pr-7"
            >
              {MARQUEE_ITEMS.map((item) => (
                <li key={`${dup}-${item.label}`} className="flex items-center gap-7">
                  <Link
                    href={item.href}
                    tabIndex={dup === 1 ? -1 : undefined}
                    className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-navy-dark no-underline transition-colors hover:text-sky-600"
                  >
                    {item.label}
                  </Link>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-cyan-500"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
