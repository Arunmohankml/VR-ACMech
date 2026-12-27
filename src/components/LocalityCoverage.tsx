import Link from 'next/link';
import { ChevronRight, MapPin } from 'lucide-react';
import { CHENNAI_LOCALITIES } from '../data/services';

export function LocalityCoverage() {
  return (
    <section aria-labelledby="locality-heading" className="site-section border-t border-slate-200 bg-ice-bg">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 id="locality-heading" className="site-heading">
              Doorstep AC Service in South Chennai &amp; Beyond
            </h2>
            <p className="site-subheading">
              Focused doorstep AC service, repair, installation, gas charging, and AMC support across
              South Chennai, including Madipakkam, Pallikaranai, Keelkattalai, Velachery,
              Medavakkam, Adambakkam, and nearby Chennai neighbourhoods. Select your locality to
              send a quick enquiry.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-navy-dark">
            <MapPin className="h-4 w-4 text-steel" strokeWidth={1.75} aria-hidden="true" />
            <span>Chennai, Tamil Nadu</span>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {CHENNAI_LOCALITIES.map((area) => (
            <Link
              key={area}
              href={`/contact?area=${encodeURIComponent(area)}`}
              className="site-locality-btn"
            >
              <span>{area}</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
