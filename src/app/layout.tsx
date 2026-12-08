import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { ButterMotionManager } from '../components/ButterMotionManager';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { MobileStickyBar } from '../components/MobileStickyBar';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VR AC Mechanics | Home & Split AC Service in Chennai',
  description:
    'VR AC Mechanics offers reliable residential split AC installation, cleaning, gas refilling, maintenance, and home AC repair services across Chennai, Tamil Nadu.',
  keywords: [
    'VR AC Mechanics',
    'AC service in Chennai',
    'split AC repair Chennai',
    'home AC mechanic Chennai',
    'AC cleaning Chennai',
    'AC installation Chennai',
    'AC gas refilling Chennai',
  ],
  icons: {
    icon: '/images/vr-logo.png',
    apple: '/images/vr-logo.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#102A43',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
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
