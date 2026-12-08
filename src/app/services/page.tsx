import type { Metadata } from 'next';
import { AlertCircle, Phone } from 'lucide-react';
import { CtaBanner } from '../../components/CtaBanner';
import { FaqSection } from '../../components/FaqSection';
import { PageHeader } from '../../components/PageHeader';
import { RevealSection } from '../../components/RevealSection';
import { ServicesDirectoryClient } from '../../components/ServicesDirectoryClient';
import { BUSINESS_INFO } from '../../config/business';
import { COMMON_AC_ISSUES } from '../../data/services';

export const metadata: Metadata = {
  title: 'Our Services | VR AC Mechanics | Split AC Service & Repair in Chennai',
  description:
    'Explore residential AC services by VR AC Mechanics in Chennai: split AC installation, uninstallation, general service, cleaning, gas refilling, repair, maintenance, and inspection.',
};

export default function ServicesPage() {
  return (
    <div className="vr-page-enter">
      <PageHeader
        title="Home & Split AC Services"
        subtitle="Clear, straightforward residential AC services for Chennai homes. Call us directly or send a quick enquiry for any service below."
        breadcrumbLabel="Services"
        backgroundImage="/images/ref-ac-filter-clean.jpg"
      />

      <section aria-labelledby="all-services-heading" className="site-section bg-white">
        <div className="site-container">
          <div>
            <h2 id="all-services-heading" className="site-heading">
              Residential AC Service Directory
            </h2>
            <p className="site-subheading">
              Filter by category or review all 8 home AC services below.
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
                  Common Home AC Problems We Check
                </h2>
                <p className="site-subheading">
                  Not sure which service you need? Match what your AC is doing below and call us.
                </p>
              </div>
              <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm shrink-0">
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Ask a Mechanic</span>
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

      <CtaBanner />
    </div>
  );
}
