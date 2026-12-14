import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CtaBanner } from '../../components/CtaBanner';
import { TrackRepairClient } from '../../components/TrackRepairClient';

export const metadata: Metadata = {
  title: 'Track AC Repair Status',
  description:
    'Check the live progress, parts ordered, and repair updates for your AC unit at VR AC Technicians in Chennai using your Tracking ID.',
};

export default function TrackPage() {
  return (
    <div className="vr-page-enter">
      <section className="border-b border-slate-800 bg-navy-dark py-12 text-white sm:py-16">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-200">
            Live Repair Status
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Track Your AC Repair
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-200">
            Enter the Tracking ID provided by our workshop staff to see real-time repair progress,
            parts ordered, and service notes.
          </p>
        </div>
      </section>

      <section className="site-section bg-white">
        <div className="site-container">
          <Suspense
            fallback={
              <div className="mx-auto max-w-4xl rounded border border-slate-200 bg-white p-8 text-center text-base text-slate-600">
                Loading repair tracker...
              </div>
            }
          >
            <TrackRepairClient />
          </Suspense>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
