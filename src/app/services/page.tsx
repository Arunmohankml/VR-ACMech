import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertCircle, ArrowRight, Phone } from 'lucide-react';
import { CtaBanner } from '../../components/CtaBanner';
import { FaqSection } from '../../components/FaqSection';
import { PageHeader } from '../../components/PageHeader';
import { RevealSection } from '../../components/RevealSection';
import { ServicesDirectoryClient } from '../../components/ServicesDirectoryClient';
import { BUSINESS_INFO } from '../../config/business';
import { AC_SERVICES, COMMON_AC_ISSUES, SERVICE_FAQS } from '../../data/services';

export const metadata: Metadata = {
  title: 'AC Service, Repair, Installation & AMC in Chennai | VR AC Technicians',
  description:
    'Complete AC service in Chennai by VR AC Technicians: AC repair, AC installation, uninstallation, deep cleaning, gas refilling, and AC AMC plans starting from Rs. 1,599.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'AC Service, Repair, Installation & AMC in Chennai | VR AC Technicians',
    description:
      'Explore AC installation, AC repair, deep cleaning, gas refilling, and AC AMC in Chennai.',
    type: 'website',
  },
};

export default function ServicesPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vractechnicians.com';

  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'AC Service, Repair, Installation and AMC in Chennai',
    provider: {
      '@type': 'HVACBusiness',
      name: BUSINESS_INFO.name,
      telephone: BUSINESS_INFO.phoneDisplay,
      url: siteUrl,
    },
    areaServed: 'Chennai, Tamil Nadu, India',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'VR AC Technicians Chennai Services',
      itemListElement: AC_SERVICES.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.title,
          description: svc.description,
          url: `${siteUrl}/services#${svc.id}`,
        },
      })),
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SERVICE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="vr-page-enter">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHeader
        title="AC Services"
        subtitle="Clear, straightforward AC services in Chennai. Call us directly or send a quick enquiry for any service below."
        breadcrumbLabel="Services"
        backgroundImage="/images/ref-ac-filter-clean.jpg"
      />

      <section aria-labelledby="all-services-heading" className="site-section bg-white">
        <div className="site-container">
          <div>
            <h2 id="all-services-heading" className="site-heading">
              AC Service Directory
            </h2>
            <p className="site-subheading">
              Filter by category or review all 8 AC services below.
            </p>
          </div>

          <ServicesDirectoryClient />
        </div>
      </section>

      <RevealSection>
        <section
          aria-labelledby="common-issues-heading"
          className="site-section border-t border-slate-200 bg-ice-bg"
        >
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 id="common-issues-heading" className="site-heading">
                  Common AC Problems We Check
                </h2>
                <p className="site-subheading">
                  Not sure which service you need? Match what your AC is doing below and call us.
                </p>
              </div>
              <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm shrink-0">
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Ask a Technician</span>
              </a>
            </div>

            <div className="mt-7 grid overflow-hidden rounded border border-slate-200 bg-white md:grid-cols-2">
              {COMMON_AC_ISSUES.map((issue, idx) => {
                const isLeft = idx % 2 === 0;
                const isBottomRow = idx >= COMMON_AC_ISSUES.length - 2;
                return (
                  <article
                    key={issue.title}
                    className={`vr-surface-hover flex items-start gap-3.5 p-5 sm:p-6 ${
                      isLeft ? 'md:border-r md:border-slate-200' : ''
                    } ${!isBottomRow ? 'border-b border-slate-200' : 'border-b border-slate-200 md:border-b-0'}`}
                  >
                    <AlertCircle
                      className="mt-1 h-5 w-5 shrink-0 text-steel"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-navy-dark">{issue.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-slate-700">
                        {issue.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </RevealSection>

      <FaqSection />

      {/* Internal Links to Helpful AC Care Guides */}
      <section aria-labelledby="service-guides-heading" className="border-t border-slate-200 bg-ice-bg py-10">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 id="service-guides-heading" className="text-xl font-bold text-navy-dark">
                Helpful AC Service, Repair &amp; AMC Guides
              </h2>
              <p className="mt-1 text-base text-slate-600">
                Read practical tips written for Chennai homeowners before booking a visit.
              </p>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel no-underline hover:underline"
            >
              <span>View all AC guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/blogs/when-to-service-split-ac-in-chennai-summer"
              className="rounded border border-slate-200 bg-white p-4 text-sm font-bold text-navy-dark no-underline transition hover:border-steel hover:text-steel"
            >
              AC Service Before Summer in Chennai
            </Link>
            <Link
              href="/blogs/why-split-ac-drips-water-indoors-chennai-homes"
              className="rounded border border-slate-200 bg-white p-4 text-sm font-bold text-navy-dark no-underline transition hover:border-steel hover:text-steel"
            >
              Why Water Drips from AC Indoor Unit
            </Link>
            <Link
              href="/blogs/ac-installation-height-copper-pipe-drain-tips"
              className="rounded border border-slate-200 bg-white p-4 text-sm font-bold text-navy-dark no-underline transition hover:border-steel hover:text-steel"
            >
              Proper AC Installation &amp; Piping Tips
            </Link>
            <Link
              href="/blogs/why-ac-amc-annual-maintenance-worth-it-chennai"
              className="rounded border border-slate-200 bg-white p-4 text-sm font-bold text-navy-dark no-underline transition hover:border-steel hover:text-steel"
            >
              Is AC AMC Worth It in Chennai?
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
