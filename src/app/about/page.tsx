import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Phone } from 'lucide-react';
import { CtaBanner } from '../../components/CtaBanner';
import { PageHeader } from '../../components/PageHeader';
import { RevealSection } from '../../components/RevealSection';
import { SolidIcon } from '../../components/SolidIcon';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';
import { BUSINESS_INFO, getWhatsAppUrl } from '../../config/business';

export const metadata: Metadata = {
  title: 'About Us | VR AC Technicians | Doorstep AC Service in Chennai',
  description:
    'Learn about VR AC Technicians, serving South Chennai and surrounding areas with doorstep Split AC, Window AC, residential and commercial AC servicing, installation, and repairs.',
  alternates: {
    canonical: '/about',
  },
};

const APPROACH_VALUES = [
  {
    icon: 'home' as const,
    title: 'AC Specialists',
    text: 'We work specifically with air conditioners, keeping every installation, service, and repair thorough and practical.',
  },
  {
    icon: 'handshake' as const,
    title: 'Respectful & Clear Visits',
    text: 'We take time to speak clearly, avoid technical jargon, and keep your space neat while servicing indoor and outdoor units.',
  },
  {
    icon: 'clipboard' as const,
    title: 'Clear Explanation First',
    text: 'Before carrying out any repair or gas refilling, we inspect the AC unit and explain what is actually needed in plain language.',
  },
  {
    icon: 'wrench' as const,
    title: 'Practical Preventive Care',
    text: 'From routine filter washing to seasonal checkups, we help keep your AC dependable through Chennai’s warm climate.',
  },
];

export default function AboutPage() {
  return (
    <div className="vr-page-enter">
      <PageHeader
        title={`About ${BUSINESS_INFO.name}`}
        subtitle="A Chennai-based AC service focused on straightforward, dependable AC care."
        breadcrumbLabel="About Us"
        backgroundImage="/images/ref-ac-indoor-repair.jpg"
      />

      <section className="site-section bg-white">
        <div className="site-container">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-steel">
                AC Specialists · {BUSINESS_INFO.city}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-navy-dark sm:text-3xl">
                Straightforward, Dependable AC Care in Chennai
              </h2>

              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                <strong>{BUSINESS_INFO.name}</strong> is a dedicated air-conditioning service
                company based in <strong>{BUSINESS_INFO.fullLocation}</strong>. We focus on split
                AC servicing, installation, cleaning, maintenance, and repairs across Chennai.
              </p>

              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                Calling a technician should be simple and reassuring. Our approach is built around
                arriving respectfully, explaining what your AC needs in everyday words, and working
                neatly around your space.
              </p>

              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                {[
                  'Dedicated to ACs and everyday cooling units',
                  'Easy to reach by direct phone call or WhatsApp, with no app required',
                  'Honest inspection and clear explanation before starting repairs',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base text-slate-800">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-steel"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/services" className="site-btn-primary">
                  Explore Our Services
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-btn-whatsapp"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="grid grid-cols-12 gap-2.5">
                <div className="col-span-7 overflow-hidden rounded border border-slate-200 bg-ice-bg">
                  <img
                    src="/images/ref-ac-technician-smile.png"
                    alt="AC technician servicing an AC unit"
                    className="h-56 w-full object-cover object-top"
                  />
                </div>
                <div className="col-span-5 overflow-hidden rounded border border-slate-200 bg-ice-bg">
                  <img
                    src="/images/ref-ac-filter-clean.jpg"
                    alt="Checking and cleaning an AC air filter"
                    className="h-56 w-full object-cover"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded border border-slate-200 bg-white">
                <table className="site-table">
                  <thead>
                    <tr>
                      <th colSpan={2}>Business Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold text-slate-600">Service Focus</td>
                      <td className="font-semibold text-navy-dark">
                        {BUSINESS_INFO.aboutPlaceholders.serviceFocus}
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold text-slate-600">Service Area</td>
                      <td className="font-semibold text-navy-dark">
                        {BUSINESS_INFO.aboutPlaceholders.serviceArea}
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold text-slate-600">Established</td>
                      <td className="text-slate-700">
                        {BUSINESS_INFO.aboutPlaceholders.established}
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold text-slate-600">Team Note</td>
                      <td className="text-slate-700">
                        {BUSINESS_INFO.aboutPlaceholders.teamNote}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Work Strip */}
      <RevealSection>
        <section aria-label="AC service gallery" className="border-t border-slate-200 bg-white py-10">
          <div className="site-container">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="group relative overflow-hidden rounded border border-slate-200 bg-ice-bg">
                <img
                  src="/images/ref-ac-service-team.jpg"
                  alt="Technicians servicing an indoor AC unit"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/85 to-transparent px-3.5 pb-2.5 pt-6 text-xs font-semibold text-white">
                  Indoor Unit Servicing
                </span>
              </div>
              <div className="group relative overflow-hidden rounded border border-slate-200 bg-ice-bg">
                <img
                  src="/images/ref-ac-outdoor-install.jpg"
                  alt="Technician installing and testing an outdoor condenser unit"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/85 to-transparent px-3.5 pb-2.5 pt-6 text-xs font-semibold text-white">
                  Outdoor Unit &amp; Piping
                </span>
              </div>
              <div className="group relative overflow-hidden rounded border border-slate-200 bg-ice-bg">
                <img
                  src="/images/ref-ac-coil-clean.png"
                  alt="Cleaned AC evaporator cooling coils"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/85 to-transparent px-3.5 pb-2.5 pt-6 text-xs font-semibold text-white">
                  Clean Cooling Coils
                </span>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="approach-heading" className="site-section border-t border-slate-200 bg-ice-bg">
          <div className="site-container">
            <h2 id="approach-heading" className="site-heading">
              Our Approach to Customer Satisfaction
            </h2>
            <p className="site-subheading">
              Good AC service comes down to respect, clarity, and reliable workmanship.
            </p>

            <div className="mt-8 grid overflow-hidden rounded border border-slate-200 bg-white md:grid-cols-2">
              {APPROACH_VALUES.map((val, idx) => {
                const borderClasses = [
                  'border-b border-slate-200 md:border-r',
                  'border-b border-slate-200',
                  'border-b border-slate-200 md:border-b-0 md:border-r',
                  '',
                ][idx];
                return (
                  <article key={val.title} className={`vr-surface-hover flex items-start gap-4 p-6 sm:p-7 ${borderClasses}`}>
                    <SolidIcon
                      name={val.icon}
                      className="mt-0.5 h-6 w-6 shrink-0 text-navy-dark"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-navy-dark">{val.title}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-slate-700">{val.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-7">
              <div>
                <h3 className="text-lg font-bold text-navy-dark">
                  Prefer Speaking Over the Phone?
                </h3>
                <p className="mt-1 text-base text-slate-700">
                  Call us directly and tell us how your AC is behaving.
                </p>
              </div>
              <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm shrink-0">
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </RevealSection>

      <CtaBanner />
    </div>
  );
}
