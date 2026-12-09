/**
 * Business Configuration for VR AC Technicians.
 */
export const BUSINESS_INFO = {
  name: 'VR AC Technicians',
  shortTagline: 'Split AC Specialists',
  city: 'Chennai',
  state: 'Tamil Nadu',
  country: 'India',
  fullLocation: 'Selayur, Chennai, Tamil Nadu - 600 073',

  // Primary & secondary contact numbers
  phoneDisplay: '+91 8122 130 646',
  phoneHref: 'tel:+918122130646',
  secondaryPhoneDisplay: '+91 8015 134 751',
  secondaryPhoneHref: 'tel:+918015134751',
  whatsappNumberRaw: '918122130646',
  whatsappDisplay: '+91 8122 130 646',
  emailPlaceholder: 'vractechnicians@example.com',
  addressPlaceholder: 'U V Swaminathan Street, Selayur, Chennai, Tamil Nadu - 600 073',
  hoursPlaceholder: 'Monday to Sunday: 08:00 AM to 08:00 PM',

  // Google Maps location
  mapLinkUrl:
    'https://maps.google.com/?q=U+V+Swaminathan+Street,Selayur,Chennai,600073,Tamil+Nadu,India',
  mapEmbedNote: 'U V Swaminathan Street, Selayur, Chennai - 600 073',

  // Business profile details
  aboutPlaceholders: {
    established: '2020',
    serviceFocus: 'Split AC Installation, Servicing & Repair',
    serviceArea: 'Selayur, Tambaram & Across Chennai',
    teamNote: 'Dedicated split AC technicians serving Chennai customers since 2020.',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello VR AC Technicians, I would like to enquire about split AC service in Chennai.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumberRaw}?text=${text}`;
}
