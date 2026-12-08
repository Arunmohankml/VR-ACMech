/**
 * Editable Business Configuration for VR AC Mechanics.
 * Update the placeholder contact details, address, hours, and map link below
 * once final business details are confirmed.
 */
export const BUSINESS_INFO = {
  name: 'VR AC Mechanics',
  shortTagline: 'Home & Split AC Specialists',
  city: 'Chennai',
  state: 'Tamil Nadu',
  country: 'India',
  fullLocation: 'Chennai, Tamil Nadu, India',

  // Editable contact placeholders
  phoneDisplay: '+91 98XXX XXXXX',
  phoneHref: 'tel:+919800000000',
  whatsappNumberRaw: '919800000000',
  whatsappDisplay: '+91 98XXX XXXXX',
  emailPlaceholder: 'vracmechanics@example.com',
  addressPlaceholder: '[Shop / Street Address Placeholder], Chennai, Tamil Nadu - 600XXX',
  hoursPlaceholder: 'Monday to Sunday: 08:00 AM to 08:00 PM (Placeholder)',

  // Editable Google Maps placeholder URL
  mapLinkUrl: 'https://maps.google.com/?q=Chennai,Tamil+Nadu,India',
  mapEmbedNote: 'Google Maps Location Placeholder: Chennai Service Coverage',

  // Editable About Us placeholders (kept honest without invented stats/history)
  aboutPlaceholders: {
    established: '[Year Established: Placeholder]',
    serviceFocus: 'Residential Split ACs & Home AC Servicing',
    serviceArea: 'Chennai & Nearby Residential Neighbourhoods',
    teamNote: '[Add technician background or owner introduction here]',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello VR AC Mechanics, I would like to enquire about home AC service in Chennai.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumberRaw}?text=${text}`;
}
