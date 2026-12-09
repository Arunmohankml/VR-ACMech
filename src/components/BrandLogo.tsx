import { BUSINESS_INFO } from '../config/business';

interface BrandLogoProps {
  inverted?: boolean;
}

/**
 * Official VR AC Technicians logo + wordmark.
 */
export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2 lg:gap-3">
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded ${
          inverted ? 'bg-white px-2 py-1' : ''
        }`}
      >
        <img
          src="/images/vr-logo.png"
          alt="VR AC Technicians logo"
          className="h-7 w-auto object-contain lg:h-10"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`whitespace-nowrap text-[15px] font-bold tracking-tight lg:text-lg ${
            inverted ? 'text-white' : 'text-navy-dark'
          }`}
        >
          {BUSINESS_INFO.name}
        </span>
        <span
          className={`whitespace-nowrap text-[11px] font-medium lg:text-xs ${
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
