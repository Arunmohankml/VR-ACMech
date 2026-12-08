import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ContactFormClient } from '../../components/ContactFormClient';
import { LocalityCoverage } from '../../components/LocalityCoverage';
import { PageHeader } from '../../components/PageHeader';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';
import { BUSINESS_INFO, getWhatsAppUrl } from '../../config/business';

export const metadata: Metadata = {
  title: 'Contact Us | VR AC Mechanics | Call or WhatsApp for AC Service in Chennai',
  description:
    'Contact VR AC Mechanics in Chennai by phone, WhatsApp, or callback form for home split AC servicing, cleaning, installation, and repairs.',
};

export default function ContactPage() {
  return (
    <div className="vr-page-enter">
      <PageHeader
        title="Contact Us"
        subtitle="Call us directly, send a WhatsApp message, or leave your phone number below for a callback."
        breadcrumbLabel="Contact Us"
        backgroundImage="/images/ref-ac-filter-clean.jpg"
      />

      <section aria-label="Direct contact details" className="border-b border-slate-200 bg-ice-bg">
        <div className="site-container">
          <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="flex flex-col justify-between py-6 sm:px-5 lg:pl-0">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  <Phone className="h-4 w-4 text-warm" strokeWidth={1.75} aria-hidden="true" />
                  <span>Phone Numbers</span>
                </div>
                <p className="mt-2 text-xl font-bold text-navy-dark">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
                <p className="mt-1 text-base font-semibold text-navy-dark">
                  <a
                    href={BUSINESS_INFO.secondaryPhoneHref}
                    className="text-navy-dark no-underline hover:underline"
                  >
                    {BUSINESS_INFO.secondaryPhoneDisplay}
                  </a>
                </p>
              </div>
              <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm mt-4 w-full">
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>

            <div className="flex flex-col justify-between py-6 sm:px-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  <WhatsAppIcon variant="brand" className="h-5 w-5" />
                  <span>WhatsApp</span>
                </div>
                <p className="mt-2 text-lg font-bold text-navy-dark">
                  {BUSINESS_INFO.whatsappDisplay}
                </p>
                <p className="mt-1 text-sm text-slate-600">Quick enquiry &amp; callback</p>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="site-btn-whatsapp mt-4 w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            <div className="flex flex-col justify-between py-6 sm:px-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  <MapPin className="h-4 w-4 text-steel" strokeWidth={1.75} aria-hidden="true" />
                  <span>Location</span>
                </div>
                <p className="mt-2 text-base font-bold text-navy-dark">
                  {BUSINESS_INFO.fullLocation}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {BUSINESS_INFO.addressPlaceholder}
                </p>
              </div>
              <p className="mt-3 flex items-start gap-1.5 text-sm font-medium text-steel">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="break-words">{BUSINESS_INFO.emailPlaceholder}</span>
              </p>
            </div>

            <div className="flex flex-col justify-between py-6 sm:px-5 lg:pr-0">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  <Clock className="h-4 w-4 text-steel" strokeWidth={1.75} aria-hidden="true" />
                  <span>Operating Hours</span>
                </div>
                <p className="mt-2 text-base font-semibold leading-relaxed text-navy-dark">
                  {BUSINESS_INFO.hoursPlaceholder}
                </p>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Home visits across Chennai residential areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-form-heading" className="site-section bg-white">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="site-panel p-6 sm:p-8 text-base text-slate-600">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>

            <div className="lg:col-span-5">
              <div className="site-panel flex h-full flex-col justify-between overflow-hidden">
                <div className="relative h-36 overflow-hidden border-b border-slate-200 bg-navy-dark">
                  <img
                    src="/images/ref-ac-filter-mesh.png"
                    alt="Clean split AC filter unit serviced in Chennai"
                    className="h-full w-full object-cover opacity-55"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/45 to-transparent" />
                  <p className="absolute bottom-3 left-6 text-sm font-semibold uppercase tracking-wider text-white">
                    Doorstep Service · Chennai, Tamil Nadu
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h2 className="text-2xl font-bold text-navy-dark">
                      Chennai Service Location
                    </h2>
                    <p className="mt-1.5 text-base text-slate-600">
                      {BUSINESS_INFO.mapEmbedNote}. Replace this box with a Google Maps embed once
                      your final shop pin is ready.
                    </p>

                    <div className="mt-5 flex h-56 flex-col items-center justify-center rounded border border-dashed border-slate-300 bg-ice-bg p-6 text-center">
                      <MapPin className="h-8 w-8 text-navy-dark" strokeWidth={1.75} aria-hidden="true" />
                      <p className="mt-3 text-lg font-bold text-navy-dark">
                        {BUSINESS_INFO.name}, Selayur
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        U V Swaminathan Street, Selayur, Chennai - 600 073
                      </p>
                      <a
                        href={BUSINESS_INFO.mapLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="site-btn-outline mt-4"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Address
                    </p>
                    <p className="mt-1 text-base text-slate-800">
                      {BUSINESS_INFO.addressPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocalityCoverage />
    </div>
  );
}
