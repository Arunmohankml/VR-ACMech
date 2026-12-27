import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { AmcPlansSection } from '../components/AmcPlansSection';
import { CtaBanner } from '../components/CtaBanner';
import { HeroPhotoBackdrop } from '../components/HeroPhotoBackdrop';
import { LocalityCoverage } from '../components/LocalityCoverage';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { RevealSection } from '../components/RevealSection';
import { ServiceCard } from '../components/ServiceCard';
import { SolidIcon } from '../components/SolidIcon';
import { VisitPhotoCycle } from '../components/VisitPhotoCycle';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import {
  AC_SERVICES,
  HOW_IT_WORKS_STEPS,
  TRUST_HIGHLIGHTS,
  WHY_CHOOSE_REASONS,
} from '../data/services';

export const metadata: Metadata = {
  title: 'AC Service in Chennai | AC Repair, Installation & AMC | VR AC Technicians',
  description:
    'Doorstep AC service in Chennai by VR AC Technicians. Split & Window AC service, AC repair, installation, gas charging, leak repair, compressor replacement, and AC AMC packages across South Chennai.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'AC Service in Chennai | AC Repair, Installation & AMC | VR AC Technicians',
    description:
      'Doorstep residential and commercial AC service, AC repair, AC installation, gas charging, and AC AMC packages in South Chennai and across Chennai.',
    type: 'website',
  },
};

const TRUST_ICON_NAMES = ['home', 'handshake', 'shield', 'check'] as const;
const TRUST_ICON_COLORS = [
  'text-sky-600',
  'text-cyan-600',
  'text-warm',
  'text-emerald-600',
] as const;
const STEP_BORDER_COLORS = [
  'border-navy-dark',
  'border-sky-500',
  'border-cyan-500',
  'border-emerald-600',
] as const;
const WHY_ICON_NAMES = ['wrench', 'handshake', 'clipboard', 'phone'] as const;

const INCLUDED_CHECKS = [
  'Complete Indoor & Outdoor Check',
  'Air Filter Cleaning',
  'Cooling Coil Cleaning',
  'Condensate Drain Pipe Clearing',
  'Gas Pressure Check',
  'Electrical Terminal Inspection',
  'Airflow & Cooling Test',
  'Clear Plain-Language Guidance',
];

export default function HomePage() {
  const previewServices = AC_SERVICES.slice(0, 6);

  return (
    <div className="vr-page-enter">
      {/* HERO SECTION */}
      <section
        aria-label="AC service hero"
        className="relative min-h-[440px] overflow-hidden border-b border-slate-800 bg-navy-dark lg:min-h-[500px]"
      >
        <HeroPhotoBackdrop />
        <div className="site-hero-service-overlay" />

        <div className="site-container relative flex min-h-[440px] items-center py-12 lg:min-h-[520px] lg:py-16">
          <div className="w-full min-w-0 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-200">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                <span>AC Service · All Over Chennai</span>
              </p>

              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                AC Service in Chennai
              </h1>

              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sky-50">
                Reliable Doorstep Servicing, General Service, Cleaning, Installation, Gas
                Refilling, and Repairs for ACs, Explained Clearly for Every Customer.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm">
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <Link href="/services" className="site-btn-white">
                  <span>Our Services</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-sky-100">
                <span>Prefer WhatsApp?</span>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white underline underline-offset-4 hover:text-cyan-200"
                >
                  <WhatsAppIcon variant="brand" className="h-5 w-5 shrink-0" />
                  <span>Send a quick WhatsApp message</span>
                </a>
              </p>

              {/* Faded Hero AMC Marquee */}
              <div
                aria-label="AMC coverage offer"
                className="mt-8 w-full min-w-0 max-w-lg overflow-hidden py-2"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent, black 14%, black 86%, transparent)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent, black 14%, black 86%, transparent)',
                }}
              >
                <div className="vr-marquee-wrap">
                  <div className="vr-marquee-track">
                    {[0, 1].map((dup) => (
                      <div
                        key={dup}
                        aria-hidden={dup === 1}
                        className="flex shrink-0 items-center gap-8 pr-8"
                      >
                        <Link
                          href="/amc"
                          tabIndex={dup === 1 ? -1 : undefined}
                          className="inline-flex items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-wide text-amber-200 no-underline transition-colors hover:text-white sm:text-lg"
                        >
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                          <span>AMC coverage starting from Rs. 1,599</span>
                        </Link>
                        <Link
                          href="/services"
                          tabIndex={dup === 1 ? -1 : undefined}
                          className="inline-flex items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-wide text-cyan-200 no-underline transition-colors hover:text-white sm:text-lg"
                        >
                          <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" aria-hidden="true" />
                          <span>AC Service, Repair &amp; Installation Across Chennai</span>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* TRUST & HIGHLIGHTS BAR */}
      <section aria-label="Service highlights" className="border-b border-slate-200 bg-ice-bg">
        <div className="site-container">
          <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {TRUST_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 py-5 sm:px-5 lg:first:pl-0 lg:last:pr-0"
              >
                <SolidIcon
                  name={TRUST_ICON_NAMES[idx] ?? 'shield'}
                  className={`mt-0.5 h-6 w-6 shrink-0 ${TRUST_ICON_COLORS[idx] ?? 'text-navy-dark'}`}
                />
                <div>
                  <h2 className="text-base font-bold text-navy-dark">{item.title}</h2>
                  <p className="mt-0.5 text-sm leading-snug text-slate-600">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <MarqueeStrip />

      {/* ATOZ SECTION 2 PATTERN: Checklist + Service Table + Photo Grid */}
      <RevealSection>
        <section aria-label="AC service overview" className="site-section bg-white">
          <div className="site-container">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="site-panel h-full p-6">
                  <h2 className="text-lg font-bold text-navy-dark">What We Check &amp; Cover</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Standard AC care steps
                  </p>
                  <ul className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                    {INCLUDED_CHECKS.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[15px] text-slate-700">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-steel"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-slate-200 pt-4 text-sm font-semibold">
                    <Link
                      href="/blogs"
                      className="inline-flex items-center gap-1.5 text-steel no-underline hover:underline"
                    >
                      <span>Read AC Care &amp; Troubleshooting Guides</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4">
                <h2 className="text-lg font-bold text-navy-dark">AC Services in Chennai</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Select a service to read details or call directly
                </p>
                <div className="mt-4 overflow-hidden rounded border border-slate-200 bg-white">
                  <table className="site-table">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th className="text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {AC_SERVICES.map((svc) => (
                        <tr key={svc.id}>
                          <td className="font-medium text-navy-dark">{svc.title}</td>
                          <td className="text-right">
                            <Link
                              href={`/services#${svc.id}`}
                              className="text-sm font-semibold text-steel no-underline hover:underline"
                            >
                              View
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm mt-5 w-full">
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Call to Enquire: {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="lg:col-span-4">
                <h2 className="text-lg font-bold text-navy-dark">Our AC Service Work</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Filter washing, cooling coil care &amp; AC inspection
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="group relative overflow-hidden rounded border border-slate-200 bg-ice-bg">
                    <img
                      src="/images/ref-ac-filter-clean.jpg"
                      alt="Split AC air filter cleaning during doorstep AC service in South Chennai"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/85 to-transparent px-2.5 pb-2 pt-5 text-xs font-semibold text-white">
                      Filter Care
                    </span>
                  </div>
                  <div className="group relative overflow-hidden rounded border border-slate-200 bg-ice-bg">
                    <img
                      src="/images/ref-ac-filter-mesh.png"
                      alt="Clean AC indoor filter mesh for residential and commercial AC service in Chennai"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/85 to-transparent px-2.5 pb-2 pt-5 text-xs font-semibold text-white">
                      Mesh Wash
                    </span>
                  </div>
                  <div className="group relative overflow-hidden rounded border border-slate-200 bg-ice-bg">
                    <img
                      src="/images/ref-ac-technician-smile.png"
                      alt="VR AC Technician inspecting Split and Window AC units in Chennai"
                      className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/85 to-transparent px-2.5 pb-2 pt-5 text-xs font-semibold text-white">
                      AC Inspection
                    </span>
                  </div>
                  <div className="group relative overflow-hidden rounded border border-slate-200 bg-ice-bg">
                    <img
                      src="/images/ref-ac-blower-clean.jpg"
                      alt="Cleaned AC blower fan and indoor drain channel for AC maintenance in Chennai"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/85 to-transparent px-2.5 pb-2 pt-5 text-xs font-semibold text-white">
                      Blower &amp; Drain
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Clean indoor filters, blowers, and cooling coils help your AC cool steadily while
                  keeping indoor air fresh.
                </p>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* SERVICES PREVIEW GRID */}
      <RevealSection>
        <section aria-labelledby="home-services-heading" className="site-section border-t border-slate-200 bg-ice-bg">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 id="home-services-heading" className="site-heading">
                  Major Services We Offer
                </h2>
                <p className="site-subheading">
                  Practical AC support across Chennai.
                </p>
              </div>
              <Link href="/services" className="site-btn-primary shrink-0">
                <span>View All 8 Services</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {previewServices.map((service) => (
                <ServiceCard key={service.id} service={service} variant="preview" />
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* HOW IT WORKS (Blended Editorial Split with AC Photo) */}
      <RevealSection>
        <section aria-labelledby="how-heading" className="site-section border-t border-slate-200 bg-white">
          <div className="site-container">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 id="how-heading" className="site-heading">
                  How a Service Visit Works
                </h2>
                <p className="site-subheading">
                  Four straightforward steps from your phone call to a working, cool room.
                </p>

                <div className="mt-8 grid gap-7 sm:grid-cols-2">
                  {HOW_IT_WORKS_STEPS.map((item, idx) => (
                    <div
                      key={item.step}
                      className={`border-t-2 pt-4 ${STEP_BORDER_COLORS[idx] ?? 'border-navy-dark'}`}
                    >
                      <p className="text-sm font-bold tracking-wide text-steel">
                        STEP 0{item.step}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold text-navy-dark">{item.title}</h3>
                      <p className="mt-2 text-base leading-relaxed text-slate-700">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <VisitPhotoCycle />
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* WHY CHOOSE US */}
      <RevealSection>
        <section aria-labelledby="why-heading" className="site-section border-t border-slate-200 bg-white pt-4">
          <div className="site-container">
            <h2 id="why-heading" className="site-heading">
              Why Choose {BUSINESS_INFO.name}
            </h2>
            <p className="site-subheading">
              Clear communication and careful AC service without unnecessary complexity.
            </p>

            <div className="mt-8 grid overflow-hidden rounded border border-slate-200 bg-white md:grid-cols-2">
              {WHY_CHOOSE_REASONS.map((reason, idx) => {
                const borderClasses = [
                  'border-b border-slate-200 md:border-r',
                  'border-b border-slate-200',
                  'border-b border-slate-200 md:border-b-0 md:border-r',
                  '',
                ][idx];
                return (
                  <article key={reason.title} className={`vr-surface-hover flex items-start gap-4 p-6 sm:p-7 ${borderClasses}`}>
                    <SolidIcon
                      name={WHY_ICON_NAMES[idx] ?? 'shield'}
                      className="mt-0.5 h-6 w-6 shrink-0 text-navy-dark"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-navy-dark">{reason.title}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-slate-700">{reason.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </RevealSection>

      <AmcPlansSection variant="preview" />

      <LocalityCoverage />

      <CtaBanner />
    </div>
  );
}
