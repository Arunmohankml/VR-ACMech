import Link from 'next/link';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import { AMC_PLANS } from '../data/amcPlans';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AmcPlansSectionProps {
  variant?: 'preview' | 'full';
}

export function AmcPlansSection({ variant = 'preview' }: AmcPlansSectionProps) {
  return (
    <section
      aria-labelledby="amc-plans-heading"
      className={`site-section border-t border-slate-200 ${
        variant === 'preview' ? 'bg-ice-bg' : 'bg-white'
      }`}
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-steel">
              Annual Maintenance Contracts · Chennai
            </p>
            <h2 id="amc-plans-heading" className="site-heading mt-1">
              AC AMC Plans in Chennai
            </h2>
            <p className="site-subheading">
              Keep your AC running smoothly all year with scheduled preventive servicing starting
              from Rs. 1,599 per AC per year.
            </p>
          </div>

          {variant === 'preview' && (
            <Link href="/amc" className="site-btn-primary shrink-0">
              <span>Explore AMC Plans</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {AMC_PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const whatsappHref = getWhatsAppUrl(
              `Hello VR AC Technicians, I would like to enquire about the ${plan.name} (${plan.price} ${plan.period}) in Chennai.`
            );
            const contactHref = `/contact?service=${encodeURIComponent(
              `AC Maintenance (${plan.name})`
            )}`;

            return (
              <article
                key={plan.id}
                className={`vr-surface-hover flex flex-col justify-between rounded border bg-white p-6 sm:p-7 ${
                  isPopular
                    ? 'border-2 border-navy-dark'
                    : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-navy-dark">{plan.name}</h3>
                    {isPopular && (
                      <span className="rounded border border-sky-300 bg-steel-soft px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-navy-dark">
                        Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-slate-600">{plan.summary}</p>

                  <div className="mt-5 border-y border-slate-100 py-4">
                    <span className="text-3xl font-bold tracking-tight text-whatsapp">
                      {plan.price}
                    </span>
                    <span className="ml-2 text-sm font-medium text-slate-500">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-base text-slate-800"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-steel"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 space-y-2.5 pt-2">
                  <Link
                    href={contactHref}
                    className={`w-full ${
                      isPopular ? 'site-btn-warm' : 'site-btn-primary'
                    } !min-h-[44px]`}
                  >
                    <span>Book {plan.name}</span>
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="site-btn-outline !min-h-[40px] !px-3 !text-sm"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-btn-whatsapp !min-h-[40px] !px-3 !text-sm"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 text-sm text-slate-600">
          * Prices shown are starting rates on a per-AC, per-year basis. Call{' '}
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-semibold text-navy-dark hover:underline"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>{' '}
          for multi-AC home or office AMC quotes in Chennai.
        </p>
      </div>
    </section>
  );
}
