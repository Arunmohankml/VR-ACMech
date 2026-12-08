interface SolidIconProps {
  name: 'home' | 'handshake' | 'shield' | 'check' | 'wrench' | 'clipboard' | 'phone';
  className?: string;
}

/**
 * Opaque filled SVG icons for trust highlights and approach sections (no outline stroke boxes).
 */
export function SolidIcon({ name, className = 'h-6 w-6' }: SolidIconProps) {
  switch (name) {
    case 'home':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M11.47 2.47a.75.75 0 0 1 1.06 0l8.5 8.5a.75.75 0 0 1-.53 1.28H19v7.5A1.25 1.25 0 0 1 17.75 21H14v-5.25a.75.75 0 0 0-.75-.75h-2.5a.75.75 0 0 0-.75.75V21H6.25A1.25 1.25 0 0 1 5 19.75v-7.5H3.5a.75.75 0 0 1-.53-1.28l8.5-8.5z" />
        </svg>
      );
    case 'handshake':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.5 4.2a4.6 4.6 0 0 0-3.2 1.3L5.6 9.2a2.5 2.5 0 0 0 0 3.5l.6.6 3.9-3.9a1.5 1.5 0 0 1 2.12 0l.78.78a.75.75 0 0 0 1.06 0l2.12-2.12a1.5 1.5 0 0 1 2.12 0l.1.1-2.7-2.66A4.6 4.6 0 0 0 12.5 4.2zm4.83 4.89-2.21 2.21a2.25 2.25 0 0 1-3.18 0l-.78-.78-4.53 4.53 3.92 3.92a2 2 0 0 0 2.83 0l5.66-5.66a2.5 2.5 0 0 0 0-3.54l-1.71-1.68z" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.25 4.25 5.4v6.1c0 4.98 3.3 9.57 7.75 10.75 4.45-1.18 7.75-5.77 7.75-10.75V5.4L12 2.25zm3.78 8.03-4.5 4.5a.75.75 0 0 1-1.06 0l-2-2a.75.75 0 1 1 1.06-1.06l1.47 1.47 3.97-3.97a.75.75 0 1 1 1.06 1.06z" />
        </svg>
      );
    case 'check':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5zm4.53 7.78-5.25 5.25a.75.75 0 0 1-1.06 0l-2.5-2.5a.75.75 0 1 1 1.06-1.06l1.97 1.97 4.72-4.72a.75.75 0 1 1 1.06 1.06z" />
        </svg>
      );
    case 'wrench':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.44 6.62a6 6 0 0 1-7.82 7.82l-6.85 6.85a2.12 2.12 0 0 1-3-3l6.85-6.85a6 6 0 0 1 7.82-7.82l-3.36 3.36 2.12 2.12 3.36-3.36a6.06 6.06 0 0 1 .88.88z" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M9 2.5a1.5 1.5 0 0 0-1.5 1.5H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.5A1.5 1.5 0 0 0 15 2.5H9zm0 1.5h6v1.5H9V4zm-1.25 5.75h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5zm0 4h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5zm0 4h5.5a.75.75 0 0 1 0 1.5h-5.5a.75.75 0 0 1 0-1.5z" />
        </svg>
      );
    case 'phone':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6.62 3.1a1.5 1.5 0 0 1 1.72-.38l2.7 1.15a1.5 1.5 0 0 1 .86 1.75l-.55 2.22a1.5 1.5 0 0 1-.43.71l-.96.95a11.05 11.05 0 0 0 4.94 4.94l.95-.96a1.5 1.5 0 0 1 .71-.43l2.22-.55a1.5 1.5 0 0 1 1.75.86l1.15 2.7a1.5 1.5 0 0 1-.38 1.72l-1.45 1.3a3 3 0 0 1-2.97.62C10.56 20.06 3.94 13.44 2.8 6.45a3 3 0 0 1 .62-2.97L6.62 3.1z" />
        </svg>
      );
  }
}
