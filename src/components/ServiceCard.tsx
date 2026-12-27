import Link from 'next/link';
import { Check, Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import type { AcServiceItem } from '../data/services';
import { ServiceIcon } from './ServiceIcon';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServiceCardProps {
  service: AcServiceItem;
  variant?: 'preview' | 'full';
}

export function ServiceCard({ service, variant = 'full' }: ServiceCardProps) {
  const enquiryUrl = `/contact?service=${encodeURIComponent(service.title)}`;
  const whatsappUrl = getWhatsAppUrl(
    `Hello VR AC Technicians, I would like to enquire about ${service.title} in Chennai.`
  );

  if (variant === 'preview') {
    return (
      <article className="vr-surface-hover group flex h-full flex-col justify-between border-b border-slate-200 bg-white py-5 sm:border sm:border-slate-200 sm:p-5">
        <div>
          <div className="mb-4 overflow-hidden rounded border border-slate-200 bg-ice-bg">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="h-32 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              loading="lazy"
            />
          </div>
          <div className="flex items-center gap-3">
            <ServiceIcon
              iconKey={service.iconKey}
              className="h-6 w-6 shrink-0 text-navy-dark"
            />
            <h3 className="text-lg font-bold text-navy-dark">{service.title}</h3>
          </div>
          <p className="mt-2.5 text-base leading-relaxed text-slate-700">{service.shortSummary}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
          <Link
            href={`/services#${service.id}`}
            className="text-[15px] font-semibold text-steel underline-offset-4 hover:underline"
          >
            View details
          </Link>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-warm no-underline hover:underline"
          >
            <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>
      </article>
    );
  }

  return (
    <article
      id={service.id}
      className="vr-surface-hover group flex flex-col justify-between gap-6 border-b border-slate-200 bg-white px-5 py-7 last:border-b-0 sm:px-7 lg:flex-row lg:items-center"
    >
      <div className="flex flex-1 flex-col gap-5 sm:flex-row sm:items-start">
        <div className="shrink-0 overflow-hidden rounded border border-slate-200 bg-ice-bg sm:w-36">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="h-40 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:h-28"
            loading="lazy"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <ServiceIcon iconKey={service.iconKey} className="h-4 w-4 text-navy-dark" />
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {service.category}
            </p>
          </div>
          <h3 className="mt-1 text-xl font-bold text-navy-dark">{service.title}</h3>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700">
            {service.description}
          </p>

          <ul className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-4">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[15px] text-slate-700">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-steel"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {service.relatedBlogSlug && service.relatedBlogTitle && (
            <p className="mt-3 text-sm text-slate-600">
              Helpful guide:{' '}
              <Link
                href={`/blogs/${service.relatedBlogSlug}`}
                className="font-semibold text-steel underline-offset-4 hover:underline"
              >
                {service.relatedBlogTitle}
              </Link>
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5 lg:w-64 lg:shrink-0 lg:flex-col">
        <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm flex-1 lg:w-full">
          <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <div className="flex flex-1 gap-2.5 lg:w-full">
          <Link href={enquiryUrl} className="site-btn-primary flex-1">
            <span>Enquire</span>
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp enquiry for ${service.title}`}
            className="site-btn-whatsapp flex-1"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
