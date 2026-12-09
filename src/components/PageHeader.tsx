import Link from 'next/link';
import { ChevronRight, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../config/business';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  backgroundImage?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbLabel,
  backgroundImage = '/images/ref-ac-hero.jpg',
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-navy-dark py-10 text-white sm:py-14">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-dark/88 via-navy-dark/70 to-navy-dark/40"
      />

      <div className="site-container relative">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
            <li>
              <Link href="/" className="text-slate-300 no-underline hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </li>
            <li aria-current="page" className="font-semibold text-white">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2.5 text-lg leading-relaxed text-slate-200">{subtitle}</p>
          </div>

          <div className="shrink-0">
            <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm">
              <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
