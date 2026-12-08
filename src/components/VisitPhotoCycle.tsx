'use client';

import { useEffect, useState } from 'react';

const VISIT_PHOTOS = [
  {
    src: '/images/ref-ac-technician-smile.png',
    alt: 'Friendly home AC mechanic arriving for a doorstep split AC checkup',
    title: 'Polite Home Arrival',
    caption: 'On-time visit scheduled around your family’s convenience.',
  },
  {
    src: '/images/ref-ac-indoor-repair.jpg',
    alt: 'Technician inspecting an indoor split AC cooling unit',
    title: 'Thorough Unit Inspection',
    caption: 'Clear diagnosis explained in plain words before work starts.',
  },
  {
    src: '/images/ref-ac-filter-clean.jpg',
    alt: 'Split AC air filter cleaning during home servicing',
    title: 'Careful Servicing & Cleaning',
    caption: 'Neat work around your furniture and walls with zero mess.',
  },
  {
    src: '/images/ref-ac-filter-mesh.png',
    alt: 'Cleaned split AC air filter mesh tested for fresh airflow',
    title: 'Cooling & Airflow Check',
    caption: 'Tested for steady cooling and clean airflow before we leave.',
  },
];

/**
 * Interactive & auto-cycling photo showcase for the Home Visit section.
 * Pauses on hover and respects prefers-reduced-motion.
 */
export function VisitPhotoCycle() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % VISIT_PHOTOS.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [paused]);

  const current = VISIT_PHOTOS[active];

  return (
    <div
      className="overflow-hidden rounded border border-slate-200 bg-ice-bg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-72 w-full overflow-hidden sm:h-80">
        {VISIT_PHOTOS.map((photo, idx) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            className={`absolute inset-0 h-full w-full object-cover ${
              idx === 0 ? 'object-top' : 'object-center'
            } transition-all duration-700 ease-out ${
              idx === active ? 'scale-[1.02] opacity-100' : 'scale-100 opacity-0'
            }`}
            loading="lazy"
          />
        ))}
      </div>

      <div className="border-t border-slate-200 bg-ice-bg px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-navy-dark">{current.title}</p>
            <p className="mt-0.5 text-sm text-slate-600">{current.caption}</p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Home visit photos">
            {VISIT_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`View photo ${idx + 1}: ${photo.title}`}
                onClick={() => setActive(idx)}
                className={`h-2 cursor-pointer rounded-sm transition-all ${
                  idx === active ? 'w-6 bg-navy-dark' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
