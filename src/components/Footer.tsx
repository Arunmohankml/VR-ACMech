import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import { AC_SERVICES } from '../data/services';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer pb-20 lg:pb-0">
      <div className="site-container py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <BrandLogo inverted />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
              Dedicated AC servicing, installation, and repair technicians serving customers
              across {BUSINESS_INFO.city}, {BUSINESS_INFO.state}.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-white">Pages</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <Link href="/" className="text-slate-300 no-underline hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 no-underline hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-300 no-underline hover:text-white">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/amc" className="text-slate-300 no-underline hover:text-white">
                  AC AMC Plans
                </Link>
              </li>
              <li>
                <Link href="/track" className="text-slate-300 no-underline hover:text-white">
                  Track AC Repair
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-slate-300 no-underline hover:text-white">
                  AC Care Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 no-underline hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold text-white">AC Services</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {AC_SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-slate-300 no-underline hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold text-white">Contact &amp; Location</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                <span>{BUSINESS_INFO.fullLocation}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                <div className="flex flex-col">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold text-white no-underline hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS_INFO.secondaryPhoneHref}
                    className="mt-0.5 text-slate-300 no-underline hover:text-white hover:underline"
                  >
                    {BUSINESS_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon variant="brand" className="mt-0.5 h-5 w-5 shrink-0" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white no-underline hover:underline"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_INFO.emailPlaceholder}`}
                  className="break-all text-slate-200 no-underline hover:text-white hover:underline"
                >
                  {BUSINESS_INFO.emailPlaceholder}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                <span>{BUSINESS_INFO.hoursPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-700 pt-6 text-sm text-slate-300 sm:flex-row">
          <p>© {CURRENT_YEAR} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Serving {BUSINESS_INFO.city}, {BUSINESS_INFO.state}</p>
        </div>
      </div>
    </footer>
  );
}
