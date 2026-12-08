'use client';

import { useState } from 'react';
import { AC_SERVICES, type AcServiceItem } from '../data/services';
import { ServiceCard } from './ServiceCard';

type CategoryFilter = 'All' | AcServiceItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Installation',
  'Cleaning & Care',
  'Repair & Gas',
  'Maintenance',
];

export function ServicesDirectoryClient() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredServices =
    selectedCategory === 'All'
      ? AC_SERVICES
      : AC_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter AC services by category"
        className="mt-7 flex flex-wrap gap-1 border-b border-slate-200"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`vr-pill-sweep min-h-[44px] cursor-pointer border-b-2 px-4 py-2.5 text-[15px] font-semibold [--btn-fill:var(--color-steel-soft)] ${
                active
                  ? 'border-navy-dark text-navy-dark'
                  : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-navy-dark'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-hidden rounded border border-slate-200 bg-white">
        {filteredServices.map((service) => (
          <ServiceCard key={service.id} service={service} variant="full" />
        ))}
      </div>
    </>
  );
}
