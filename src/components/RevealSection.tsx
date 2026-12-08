'use client';

import type { ReactNode } from 'react';
import { useScrollReveal } from '../hooks/usePageHelpers';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
}

export function RevealSection({ children, className = '' }: RevealSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`vr-reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
