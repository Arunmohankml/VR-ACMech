'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Clock,
  Package,
  Phone,
  Search,
  Wrench,
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import {
  getFirestoreRepairById,
  REPAIR_STATUSES,
  type RepairRecord,
  type RepairStatus,
} from '../lib/firebaseDb';
import { WhatsAppIcon } from './WhatsAppIcon';

function formatRupees(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^(rs\.?|inr|₹)\b/i.test(trimmed) || /\brs\.?$/i.test(trimmed)) {
    return trimmed;
  }
  return `Rs. ${trimmed}`;
}

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function getStatusBadgeClass(status: RepairStatus): string {
  switch (status) {
    case 'Delivered':
    case 'Ready for Pickup':
      return 'border-emerald-300 bg-emerald-50 text-whatsapp';
    case 'Repairing':
    case 'Diagnosing':
      return 'border-sky-300 bg-steel-soft text-steel';
    case 'Parts Ordered':
      return 'border-amber-300 bg-amber-50 text-warm';
    default:
      return 'border-slate-300 bg-slate-100 text-navy-dark';
  }
}

export function TrackRepairClient() {
  const searchParams = useSearchParams();
  const initialId = (searchParams.get('id') || '').trim().toUpperCase();

  const [trackingInput, setTrackingInput] = useState(initialId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [repair, setRepair] = useState<RepairRecord | null>(null);
  const [searchedId, setSearchedId] = useState('');

  const lookupRepair = useCallback(async (rawId: string) => {
    const cleanId = rawId.trim().toUpperCase();
    if (!cleanId) {
      setError('Please enter your Repair Tracking ID (for example: VR-REP-1234).');
      setRepair(null);
      return;
    }

    setLoading(true);
    setError('');
    setSearchedId(cleanId);
    try {
      const found = await getFirestoreRepairById(cleanId);
      if (!found) {
        setRepair(null);
        setError(
          `No repair record found for "${cleanId}". Please check the ID given by our technician or call us for help.`
        );
        return;
      }
      setRepair(found);
    } catch {
      setRepair(null);
      setError('Unable to check repair status right now. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialId) {
      void lookupRepair(initialId);
    }
  }, [initialId, lookupRepair]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void lookupRepair(trackingInput);
  }

  const currentStepIndex = repair ? REPAIR_STATUSES.indexOf(repair.currentStatus) : -1;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Tracking ID Search Box */}
      <form
        onSubmit={handleSubmit}
        className="site-panel p-6 sm:p-8"
      >
        <label
          htmlFor="track-id-input"
          className="block text-xl font-bold text-navy-dark"
        >
          Enter Your Repair Tracking ID
        </label>
        <p className="mt-1 text-base text-slate-600">
          Type the ID given by our VR AC Technicians staff (for example: <span className="font-semibold text-navy-dark">VR-REP-4821</span>).
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="track-id-input"
              type="text"
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value.toUpperCase())}
              placeholder="e.g. VR-REP-4821"
              className="site-input !pl-11 font-semibold uppercase tracking-wider"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="site-btn-primary sm:min-w-[170px] disabled:opacity-60"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>{loading ? 'Checking...' : 'Track Status'}</span>
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
          >
            {error}
          </div>
        )}
      </form>

      {/* Repair Status Result */}
      {repair && (
        <div className="space-y-6">
          {/* Overview Card */}
          <div className="site-panel overflow-hidden">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-ice-bg p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-steel">
                  Tracking ID: {repair.trackingId}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-navy-dark">
                  {repair.customerName}
                </h2>
                <p className="mt-1 text-base text-slate-700">{repair.acDetails}</p>
              </div>
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <span
                  className={`inline-flex items-center rounded border px-3.5 py-1.5 text-sm font-bold ${getStatusBadgeClass(
                    repair.currentStatus
                  )}`}
                >
                  {repair.currentStatus}
                </span>
                {repair.estimatedCost && (
                  <p className="text-sm font-bold text-navy-dark">
                    Estimated / Total: {formatRupees(repair.estimatedCost)}
                  </p>
                )}
              </div>
            </div>

            {/* Step-by-Step Progress Bar */}
            <div className="border-b border-slate-200 p-6 sm:p-8">
              <p className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
                Repair Stage Progress
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {REPAIR_STATUSES.map((step, idx) => {
                  const completed = idx <= currentStepIndex;
                  const isCurrent = idx === currentStepIndex;
                  return (
                    <div
                      key={step}
                      className={`rounded border p-3 text-center transition ${
                        isCurrent
                          ? 'border-navy-dark bg-steel-soft text-navy-dark'
                          : completed
                          ? 'border-emerald-200 bg-emerald-50 text-whatsapp'
                          : 'border-slate-200 bg-slate-50 text-slate-400'
                      }`}
                    >
                      <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-current text-xs font-bold">
                        {completed ? (
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          idx + 1
                        )}
                      </div>
                      <p className="text-xs font-bold leading-snug">{step}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detailed Updates Timeline */}
            <div className="p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-navy-dark">
                  Work &amp; Parts Updates ({repair.updates.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Last updated: {formatDateTime(repair.updatedAt)}
                </p>
              </div>

              {repair.updates.length === 0 ? (
                <p className="text-base text-slate-600">
                  Your AC unit has been logged. Our technicians will post updates here shortly.
                </p>
              ) : (
                <div className="space-y-4">
                  {repair.updates.map((entry, idx) => (
                    <div
                      key={entry.id || `${entry.createdAt}-${idx}`}
                      className="rounded border border-slate-200 bg-slate-50 p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 text-xs font-bold ${getStatusBadgeClass(
                              entry.status
                            )}`}
                          >
                            {entry.status === 'Parts Ordered' ? (
                              <Package className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{entry.status}</span>
                          </span>
                          {entry.amount && (
                            <span className="inline-flex items-center rounded border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-warm">
                              Cost: {formatRupees(entry.amount)}
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{formatDateTime(entry.createdAt)}</span>
                        </span>
                      </div>

                      <p className="mt-2.5 whitespace-pre-line text-base leading-relaxed text-navy-dark">
                        {entry.note}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Customer Support Box */}
          <div className="site-panel flex flex-col justify-between gap-4 bg-ice-bg p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-bold text-navy-dark">
                Have a question about repair {searchedId}?
              </p>
              <p className="text-sm text-slate-600">
                Call or WhatsApp our technicians directly with your Tracking ID.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm !min-h-[44px]">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hello VR AC Technicians, I am checking on my AC repair Tracking ID: ${repair.trackingId}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="site-btn-whatsapp !min-h-[44px]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
