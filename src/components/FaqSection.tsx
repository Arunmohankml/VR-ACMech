'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SERVICE_FAQS } from '../data/services';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section aria-labelledby="service-faq-heading" className="site-section bg-white">
      <div className="site-container">
        <div className="mx-auto max-w-4xl">
          <h2 id="service-faq-heading" className="site-heading">
            Frequently Asked Questions
          </h2>
          <p className="site-subheading">
            Clear answers about split AC visits, inspection, and servicing across Chennai.
          </p>

          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {SERVICE_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const numLabel = String(idx + 1).padStart(2, '0');
              return (
                <article key={faq.question} className="vr-surface-hover px-3">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center gap-4 bg-transparent py-4 text-left text-base font-bold text-navy-dark hover:text-steel sm:py-5 sm:text-lg"
                    >
                      <span className="w-7 shrink-0 text-sm font-bold text-slate-500">
                        {numLabel}
                      </span>
                      <span className="flex-1">{faq.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-navy-dark' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-answer-${idx}`}
                      className="pb-5 pl-11 pr-4 text-base leading-relaxed text-slate-700"
                    >
                      {faq.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
