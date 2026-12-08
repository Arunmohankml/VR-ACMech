'use client';

import { useEffect } from 'react';

const INTERACTIVE_SELECTOR = [
  '.site-btn-warm',
  '.site-btn-primary',
  '.site-btn-white',
  '.site-btn-whatsapp',
  '.site-btn-outline',
  '.site-locality-btn',
  '.site-nav-link',
  '.vr-surface-hover',
  '.site-table tbody tr',
  'button',
  'a[class*="site-btn"]',
].join(',');

/**
 * Lightweight global pointer tracker updating --mx and --my CSS variables
 * on hovered interactive controls for smooth cursor-origin fill and spotlight effects.
 * Uses passive listeners with zero React re-renders.
 */
export function ButterMotionManager() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const updateCoords = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || typeof target.closest !== 'function') return;
      const el = target.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (!el) return;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--mx', `${Math.max(0, Math.min(100, x)).toFixed(2)}%`);
        el.style.setProperty('--my', `${Math.max(0, Math.min(100, y)).toFixed(2)}%`);
      });
    };

    document.addEventListener('pointerover', updateCoords, { passive: true });
    document.addEventListener('pointermove', updateCoords, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('pointerover', updateCoords);
      document.removeEventListener('pointermove', updateCoords);
    };
  }, []);

  return null;
}
