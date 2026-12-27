'use client';

import { useEffect, useRef } from 'react';

/**
 * Full-bleed Hero background video with poster fallback.
 * Respects prefers-reduced-motion by pausing playback on reduced-motion devices.
 */
export function HeroPhotoBackdrop() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore autoplay restrictions; poster image remains visible.
      });
    }
  }, []);

  return (
    <>
      <img
        src="/images/ref-ac-hero.jpg"
        alt="Technician performing Split AC service in Chennai"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/ref-ac-hero.jpg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src="/videos/hero-ac.mp4" type="video/mp4" />
      </video>
    </>
  );
}
