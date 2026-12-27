import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { ButterMotionManager } from '../components/ButterMotionManager';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { MobileStickyBar } from '../components/MobileStickyBar';
import { BUSINESS_INFO } from '../config/business';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vractechnicians.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'VR AC Technicians | AC Service in Chennai',
  description:
    'VR AC Technicians offers reliable AC installation, cleaning, gas refilling, maintenance, and AC repair services across Chennai, Tamil Nadu.',
  keywords: [
    'AC Service in Chennai',
    'AC Repair in Chennai',
    'AC Installation in Chennai',
    'AC Gas Charging in Chennai',
    'AC Gas Leak Repair in Chennai',
    'Split AC Service in Chennai',
    'Window AC Service in Chennai',
    'Commercial AC Service in Chennai',
    'Residential AC Service in Chennai',
    'AC AMC Packages in Chennai',
    'AC Compressor Replacement in Chennai',
    'AC Maintenance in Chennai',
    'Doorstep AC Service in Chennai',
    'VR AC Technicians',
  ],
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'VR AC Technicians | AC Service in Chennai',
    description:
      'VR AC Technicians offers reliable AC installation, cleaning, gas refilling, maintenance, and AC repair services across Chennai, Tamil Nadu.',
    url: SITE_URL,
    siteName: 'VR AC Technicians',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/ref-ac-hero.jpg',
        alt: 'VR AC Technicians servicing an AC unit in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VR AC Technicians | AC Service in Chennai',
    description:
      'Reliable AC installation, cleaning, gas refilling, maintenance, and AC repair services across Chennai.',
    images: ['/images/ref-ac-hero.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '-81YCFIsPT7mLE0Ehgv7dTEx3-l4vBZKu9geGzlfv74',
  },
  icons: {
    icon: '/images/vr-logo.png',
    apple: '/images/vr-logo.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#102A43',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: BUSINESS_INFO.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/vr-logo.png`,
    image: `${SITE_URL}/images/ref-ac-hero.jpg`,
    telephone: BUSINESS_INFO.phoneDisplay,
    email: BUSINESS_INFO.emailPlaceholder,
    foundingDate: BUSINESS_INFO.aboutPlaceholders.established,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'U V Swaminathan Street, Selayur',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600073',
      addressCountry: 'IN',
    },
    areaServed: [
      'South Chennai',
      'Madipakkam',
      'Pallikaranai',
      'Keelkattalai',
      'Velachery',
      'Medavakkam',
      'Adambakkam',
      'Selayur',
      'Tambaram',
      'Adyar',
      'Anna Nagar',
      'T. Nagar',
      'Chennai',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
  };

  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-navy-dark focus:px-4 focus:py-3 focus:text-base focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        <div className="flex min-h-screen flex-col bg-white text-slate-800">
          <ButterMotionManager />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileStickyBar />
        </div>
      </body>
    </html>
  );
}
