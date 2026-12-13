'use client';

import { useEffect, useState } from 'react';

const HERO_SLIDES = [
  {
    src: '/images/ref-ac-hero.jpg',
    alt: 'Technician checking a wall-mounted AC unit in Chennai',
  },
  {
    src: '/images/ref-ac-indoor-repair.jpg',
    alt: 'Technician inspecting indoor AC cooling fins',
  },
  {
    src: '/images/ref-ac-filter-clean.jpg',
    alt: 'Technician cleaning AC air filters',
  },
];

/**
 * Hero background video with smooth crossfading AC photography fallback.
 * Respects prefers-reduced-motion.
 */
export function HeroPhotoBackdrop() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setReducedMotion(true);
      return;
    }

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

      {!reducedMotion && (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/ref-ac-hero.jpg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/videos/hero-ac.mp4" type="video/mp4" />
        </video>
      )}
    </>
  );
}
