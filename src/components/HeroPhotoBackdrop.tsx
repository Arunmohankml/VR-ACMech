'use client';

import { useEffect, useState } from 'react';

const HERO_SLIDES = [
  {
    src: '/images/ref-ac-hero.jpg',
    alt: 'Technician checking a home wall-mounted split AC unit in Chennai',
  },
  {
    src: '/images/ref-ac-indoor-repair.jpg',
    alt: 'Mechanic inspecting indoor split AC cooling fins',
  },
  {
    src: '/images/ref-ac-filter-clean.jpg',
    alt: 'Technician cleaning residential split AC air filters',
  },
];

/**
 * Smooth crossfading hero photography backdrop.
 * Respects prefers-reduced-motion by staying on the primary photo.
 */
export function HeroPhotoBackdrop() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {HERO_SLIDES.map((slide, idx) => {
        const active = idx === activeIndex;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt={idx === 0 ? slide.alt : ''}
            aria-hidden={idx !== 0}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out ${
              active ? 'scale-[1.03] opacity-100' : 'scale-100 opacity-0'
            }`}
          />
        );
      })}
    </>
  );
}
