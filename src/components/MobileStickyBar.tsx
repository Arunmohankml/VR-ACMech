import { Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Persistent mobile bottom bar for one-tap Call Now and WhatsApp.
 */
export function MobileStickyBar() {
  return (
    <div className="site-mobile-sticky-bar lg:hidden" role="region" aria-label="Quick contact actions">
      <div className="grid grid-cols-2 gap-2.5">
        <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm w-full !py-2.5 !text-base">
          <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="site-btn-whatsapp w-full !py-2.5 !text-base"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
