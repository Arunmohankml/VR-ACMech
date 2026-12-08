import { Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Persistent mobile bottom bar for one-tap Call Now and WhatsApp.
 */
export function MobileStickyBar() {
  return (
    <div className="site-mobile-sticky-bar lg:hidden" role="region" aria-label="Quick contact actions">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="site-btn-warm w-full !min-h-[38px] !px-3 !py-1.5 !text-sm"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="site-btn-whatsapp w-full !min-h-[38px] !px-3 !py-1.5 !text-sm"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
