'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, Phone, Send, X } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import { AMC_PLANS, type AmcPlan } from '../data/amcPlans';
import { createFirestoreEnquiry } from '../lib/firebaseDb';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AmcPlansSectionProps {
  variant?: 'preview' | 'full';
}

export function AmcPlansSection({ variant = 'preview' }: AmcPlansSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<AmcPlan | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [areaNote, setAreaNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!selectedPlan) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPlan(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPlan]);

  function openBookingModal(plan: AmcPlan) {
    setSelectedPlan(plan);
    setError('');
    setSubmitted(false);
  }

  function closeBookingModal() {
    setSelectedPlan(null);
    setError('');
    setSubmitted(false);
  }

  async function handleBookSubmit(e: FormEvent) {
    e.preventDefault();
    if (!selectedPlan) return;
    setError('');

    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.replace(/\s+/g, '').trim();

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!cleanPhone || cleanPhone.length < 8) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      await createFirestoreEnquiry({
        name: cleanName,
        phone: customerPhone.trim(),
        email: '',
        service: `AMC Booking (${selectedPlan.name})`,
        locality: areaNote.trim(),
        message: `Requested callback for ${selectedPlan.name} (${selectedPlan.price} ${selectedPlan.period}).${
          areaNote.trim() ? ` Area: ${areaNote.trim()}` : ''
        }`,
      });
      setSubmitted(true);
      setCustomerName('');
      setCustomerPhone('');
      setAreaNote('');
    } catch {
      setError('Unable to submit your booking right now. Please call us or use WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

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
              AMC Plans in Chennai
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

            return (
              <article
                key={plan.id}
                className={`vr-surface-hover flex flex-col justify-between rounded border bg-white p-6 sm:p-7 ${
                  isPopular ? 'border-2 border-navy-dark' : 'border-slate-200'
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
                  <button
                    type="button"
                    onClick={() => openBookingModal(plan)}
                    className={`w-full ${
                      isPopular ? 'site-btn-warm' : 'site-btn-primary'
                    } !min-h-[44px]`}
                  >
                    <span>Book {plan.name}</span>
                  </button>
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

      {/* Book AMC Callback Modal */}
      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="amc-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBookingModal();
          }}
        >
          <div className="w-full max-w-md rounded border border-slate-200 bg-white p-6 shadow-xl sm:p-7">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-steel">
                  {selectedPlan.name} · {selectedPlan.price}
                </p>
                <h3 id="amc-modal-title" className="mt-0.5 text-xl font-bold text-navy-dark">
                  Request AMC Callback
                </h3>
              </div>
              <button
                type="button"
                onClick={closeBookingModal}
                aria-label="Close booking dialog"
                className="rounded border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-navy-dark"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-5 space-y-4">
                <div className="rounded border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp" />
                    <div>
                      <p className="font-bold">Booking Request Received!</p>
                      <p className="mt-1 text-sm">
                        Our technician team will call you back shortly for{' '}
                        <strong>{selectedPlan.name}</strong>.
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeBookingModal}
                  className="site-btn-primary w-full"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookSubmit} className="mt-5 space-y-4">
                <p className="text-sm text-slate-600">
                  Enter your name and mobile number below and we will call you back soon.
                </p>

                {error && (
                  <div
                    role="alert"
                    className="rounded border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="amc-book-name" className="mb-1 block text-sm font-semibold text-navy-dark">
                    Your Name *
                  </label>
                  <input
                    id="amc-book-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="site-input"
                  />
                </div>

                <div>
                  <label htmlFor="amc-book-phone" className="mb-1 block text-sm font-semibold text-navy-dark">
                    Mobile Number *
                  </label>
                  <input
                    id="amc-book-phone"
                    type="tel"
                    required
                    placeholder="e.g. 98XXX XXXXX"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="site-input"
                  />
                </div>

                <div>
                  <label htmlFor="amc-book-area" className="mb-1 block text-sm font-semibold text-navy-dark">
                    Chennai Area (Optional)
                  </label>
                  <input
                    id="amc-book-area"
                    type="text"
                    placeholder="e.g. Madipakkam, Velachery"
                    value={areaNote}
                    onChange={(e) => setAreaNote(e.target.value)}
                    className="site-input"
                  />
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="site-btn-primary flex-1 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Request Callback'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={closeBookingModal}
                    className="site-btn-outline"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
