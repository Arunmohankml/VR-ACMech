import type { AcServiceItem } from '../data/services';

interface ServiceIconProps {
  iconKey: AcServiceItem['iconKey'];
  className?: string;
}

/**
 * Solid opaque icons (filled SVG paths, no stroke outline) for mature service clarity.
 */
export function ServiceIcon({ iconKey, className = 'h-6 w-6' }: ServiceIconProps) {
  switch (iconKey) {
    case 'install':
      // Solid Split AC wall unit with cool airflow
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4 4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4zm2 7.5a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H6.75a.75.75 0 0 1-.75-.75zM18.25 7a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5zM7.5 17a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zm4.5 0a1 1 0 0 1 1 1v2.5a1 1 0 1 1-2 0V18a1 1 0 0 1 1-1zm4.5 0a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1z" />
        </svg>
      );
    case 'uninstall':
      // Solid removal/package-out box icon
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.25 3.75 6.5v11L12 21.75l8.25-4.25v-11L12 2.25zm0 2.07 5.77 2.98L12 10.28 6.23 7.3 12 4.32zM9 13.75h6a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5z" />
        </svg>
      );
    case 'general':
      // Solid water/coolant drop + precision check
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.5C12 2.5 5 10.1 5 15a7 7 0 0 0 14 0c0-4.9-7-12.5-7-12.5zm3.3 11.45-3.75 3.75a.75.75 0 0 1-1.06 0l-1.79-1.8a.75.75 0 1 1 1.06-1.06l1.26 1.27 3.22-3.22a.75.75 0 1 1 1.06 1.06z" />
        </svg>
      );
    case 'cleaning':
      // Solid sparkle / clean star icon
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M11 2.5 13.1 8.4 19 10.5l-5.9 2.1L11 18.5l-2.1-5.9L3 10.5l5.9-2.1L11 2.5zm7.5 11.5 1.15 2.85L22.5 18l-2.85 1.15L18.5 22l-1.15-2.85L14.5 18l2.85-1.15L18.5 14z" />
        </svg>
      );
    case 'gas':
      // Solid pressure gauge icon
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3a9 9 0 0 0-7.79 13.5A2 2 0 0 0 5.95 17.5h12.1a2 2 0 0 0 1.74-1A9 9 0 0 0 12 3zm3.88 5.65-2.7 3.92a1.75 1.75 0 1 1-1.45-1.02l3.15-3.65a.75.75 0 0 1 1 .75z" />
        </svg>
      );
    case 'repair':
      // Solid wrench icon
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.44 6.62a6 6 0 0 1-7.82 7.82l-6.85 6.85a2.12 2.12 0 0 1-3-3l6.85-6.85a6 6 0 0 1 7.82-7.82l-3.36 3.36 2.12 2.12 3.36-3.36a6.06 6.06 0 0 1 .88.88z" />
        </svg>
      );
    case 'maintenance':
      // Solid shield check icon
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.25 4.25 5.4v6.1c0 4.98 3.3 9.57 7.75 10.75 4.45-1.18 7.75-5.77 7.75-10.75V5.4L12 2.25zm3.78 8.03-4.5 4.5a.75.75 0 0 1-1.06 0l-2-2a.75.75 0 1 1 1.06-1.06l1.47 1.47 3.97-3.97a.75.75 0 1 1 1.06 1.06z" />
        </svg>
      );
    case 'inspection':
    default:
      // Solid clipboard check icon
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M9 2.5a1.5 1.5 0 0 0-1.5 1.5H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.5A1.5 1.5 0 0 0 15 2.5H9zm0 1.5h6v1.5H9V4zm6.53 7.28-4.25 4.25a.75.75 0 0 1-1.06 0l-1.97-1.97a.75.75 0 1 1 1.06-1.06l1.44 1.44 3.72-3.72a.75.75 0 1 1 1.06 1.06z" />
        </svg>
      );
  }
}
