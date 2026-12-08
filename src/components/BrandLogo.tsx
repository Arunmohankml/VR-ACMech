import { BUSINESS_INFO } from '../config/business';

interface BrandLogoProps {
  inverted?: boolean;
}

/**
 * Clean, mature monogram & wordmark for VR AC Mechanics.
 */
export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border text-sm font-extrabold tracking-tight ${
          inverted
            ? 'border-slate-500 bg-navy text-white'
            : 'border-navy-dark bg-navy-dark text-white'
        }`}
        aria-hidden="true"
      >
        VR
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-lg font-bold tracking-tight ${
            inverted ? 'text-white' : 'text-navy-dark'
          }`}
        >
          {BUSINESS_INFO.name}
        </span>
        <span
          className={`text-xs font-medium ${
            inverted ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {BUSINESS_INFO.shortTagline}
          <span className="hidden sm:inline"> · {BUSINESS_INFO.city}</span>
        </span>
      </span>
    </span>
  );
}
