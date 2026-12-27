import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { AmcPlansSection } from '../../components/AmcPlansSection';
import { CtaBanner } from '../../components/CtaBanner';
import { PageHeader } from '../../components/PageHeader';
import { BUSINESS_INFO } from '../../config/business';
import { AMC_PLANS } from '../../data/amcPlans';

export const metadata: Metadata = {
  title: 'AC AMC Packages in Chennai | Annual AC Maintenance from Rs. 1,599 | VR AC Technicians',
  description:
    'Affordable residential and commercial AC AMC packages in Chennai by VR AC Technicians. Basic AMC (Rs. 1,599), Standard AMC (Rs. 2,499), and Premium AMC (Rs. 3,499) across South Chennai.',
  alternates: {
    canonical: '/amc',
  },
  openGraph: {
    title: 'AC AMC Packages in Chennai | Annual Maintenance Plans | VR AC Technicians',
    description:
      'Compare Basic, Standard, and Premium AC AMC packages in Chennai starting from Rs. 1,599 per AC per year.',
    type: 'website',
  },
};

const AMC_BENEFITS = [
  'Scheduled preventive visits before and during peak Chennai summer',
  'Cleaner indoor airflow, fresher air, and reduced musty odors',
  'Drain line flushing to help prevent indoor water dripping',
  'Electrical terminal, capacitor, and cooling checks to catch faults early',
  'Priority technician support when you need urgent assistance',
  'Simple phone and WhatsApp coordination without app signups',
];

export default function AmcPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vractechnicians.com';

  const amcJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AC AMC in Chennai (Annual Maintenance Contract)',
    serviceType: 'AC Annual Maintenance Contract',
    provider: {
      '@type': 'HVACBusiness',
      name: BUSINESS_INFO.name,
      telephone: BUSINESS_INFO.phoneDisplay,
      url: siteUrl,
    },
    areaServed: 'Chennai, Tamil Nadu, India',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'VR AC Technicians AC AMC Plans',
      itemListElement: AMC_PLANS.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        description: `${plan.summary} Includes: ${plan.features.join(', ')}.`,
        priceCurrency: 'INR',
        price: plan.numericPrice,
        url: `${siteUrl}/amc#${plan.id}`,
      })),
    },
  };

  return (
    <div className="vr-page-enter">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(amcJsonLd) }}
      />

      <PageHeader
        title="AC AMC Plans in Chennai"
        subtitle="Simple, transparent Annual Maintenance Contracts starting from Rs. 1,599 per AC per year for homes and offices across Chennai."
        breadcrumbLabel="AMC Plans"
        backgroundImage="/images/ref-ac-service-team.jpg"
      />

      <AmcPlansSection variant="full" />

      <section aria-labelledby="amc-benefits-heading" className="site-section border-t border-slate-200 bg-ice-bg">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-steel">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Why Choose Annual AC Maintenance</span>
              </div>
              <h2 id="amc-benefits-heading" className="site-heading mt-2">
                Why AC AMC Makes Sense in Chennai
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                With Chennai temperatures staying warm for most of the year, regular preventive
                servicing helps keep cooling steady, prevents sudden summer breakdowns, and avoids
                costly emergency repairs.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {AMC_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 rounded border border-slate-200 bg-white p-4 text-[15px] text-slate-700"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-steel"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="site-panel p-6 sm:p-7">
                <h3 className="text-xl font-bold text-navy-dark">
                  Want to Learn More Before Choosing?
                </h3>
                <p className="mt-2 text-base text-slate-600">
                  Read our detailed Chennai AC AMC guide or explore all 8 AC services we offer.
                </p>
                <div className="mt-5 space-y-3">
                  <Link
                    href="/blogs/why-ac-amc-annual-maintenance-worth-it-chennai"
                    className="site-btn-primary w-full"
                  >
                    <span>Read: Is AC AMC Worth It in Chennai?</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/services" className="site-btn-outline w-full">
                    <span>View All 8 AC Services</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
