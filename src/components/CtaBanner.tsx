import Link from 'next/link';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CtaBannerProps {
  heading?: string;
  description?: string;
}

export function CtaBanner({
  heading = 'Need Reliable Home AC Service in Chennai?',
  description = 'Call VR AC Mechanics directly or send a WhatsApp enquiry for split AC servicing, cleaning, installation, or home repairs.',
}: CtaBannerProps) {
  return (
    <section
      aria-label="Contact call to action"
      className="relative overflow-hidden border-t border-slate-800 bg-navy-dark py-12 text-white lg:py-14"
    >
      <img
        src="/images/ref-ac-indoor-repair.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/92 to-navy-dark/80"
      />

      <div className="site-container relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{heading}</h2>
            <p className="mt-2 text-lg text-slate-200">{description}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm">
              <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="site-btn-whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
            <Link href="/contact" className="site-btn-white">
              <span>Request Callback</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
