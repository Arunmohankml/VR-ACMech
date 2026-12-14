'use client';

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Plus,
  RefreshCw,
  Search,
  Send,
  Trash2,
  Wrench,
} from 'lucide-react';
import type { UserRole } from '../lib/adminAuth';
import {
  addFirestoreRepairUpdate,
  createFirestoreRepair,
  deleteFirestoreRepair,
  generateRepairTrackingId,
  listFirestoreRepairs,
  REPAIR_STATUSES,
  type RepairRecord,
  type RepairStatus,
} from '../lib/firebaseDb';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RepairTrackerManagerClientProps {
  role: UserRole;
  userEmail: string;
}

function formatRupees(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^(rs\.?|inr|₹)\b/i.test(trimmed) || /\brs\.?$/i.test(trimmed)) {
    return trimmed;
  }
  return `Rs. ${trimmed}`;
}

function formatShortDate(iso: string): string {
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

function buildTrackWhatsAppHref(job: RepairRecord): string {
  let digits = job.customerPhone.replace(/\D/g, '');
  if (digits.length === 10) digits = `91${digits}`;
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://vracmechanics.vercel.app';
  const trackUrl = `${origin}/track?id=${encodeURIComponent(job.trackingId)}`;
  const msg = encodeURIComponent(
    `Hello ${job.customerName}, your AC repair (${job.acDetails}) is registered with VR AC Technicians.\n\nTracking ID: ${job.trackingId}\nCurrent Status: ${job.currentStatus}\nTrack live progress here: ${trackUrl}`
  );
  return `https://wa.me/${digits}?text=${msg}`;
}

export function RepairTrackerManagerClient({
  role,
  userEmail,
}: RepairTrackerManagerClientProps) {
  const [repairs, setRepairs] = useState<RepairRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState('');

  // Create form state
  const [showCreateForm, setShowCreateForm] = useState(true);
  const [trackingId, setTrackingId] = useState(() => generateRepairTrackingId());
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [acDetails, setAcDetails] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [initialNote, setInitialNote] = useState('');
  const [creating, setCreating] = useState(false);

  // Filter & expand state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | RepairStatus>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Per-job update form drafts
  const [draftStatus, setDraftStatus] = useState<Record<string, RepairStatus>>({});
  const [draftNote, setDraftNote] = useState<Record<string, string>>({});
  const [draftAmount, setDraftAmount] = useState<Record<string, string>>({});
  const [draftEstimate, setDraftEstimate] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const loadRepairs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const items = await listFirestoreRepairs();
      setRepairs(items);
    } catch {
      setError('Unable to load repair jobs from Firestore.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRepairs();
  }, [loadRepairs]);

  async function handleCreateRepair(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!customerName.trim() || customerPhone.replace(/\s+/g, '').length < 8 || !acDetails.trim()) {
      setError('Customer name, valid phone number, and AC unit / issue details are required.');
      return;
    }

    setCreating(true);
    try {
      const created = await createFirestoreRepair({
        trackingId,
        customerName,
        customerPhone,
        acDetails,
        estimatedCost,
        initialNote,
        createdBy: userEmail || 'Staff',
      });
      setRepairs((prev) => [created, ...prev]);
      setExpandedId(created.trackingId);
      setTrackingId(generateRepairTrackingId());
      setCustomerName('');
      setCustomerPhone('');
      setAcDetails('');
      setEstimatedCost('');
      setInitialNote('');
    } catch {
      setError('Could not create repair tracking ID in Firestore.');
    } finally {
      setCreating(false);
    }
  }

  async function handlePostUpdate(job: RepairRecord) {
    const nextStatus = draftStatus[job.trackingId] || job.currentStatus;
    const note = (draftNote[job.trackingId] || '').trim();
    const amount = (draftAmount[job.trackingId] || '').trim();
    const estimate =
      typeof draftEstimate[job.trackingId] === 'string'
        ? draftEstimate[job.trackingId]
        : job.estimatedCost;

    if (!note && nextStatus === job.currentStatus && !amount && estimate === job.estimatedCost) {
      setError('Please enter a progress note, amount, or change the status before posting.');
      return;
    }

    setSavingId(job.trackingId);
    setError('');
    try {
      const updated = await addFirestoreRepairUpdate(job.trackingId, {
        status: nextStatus,
        note: note || `Status updated to ${nextStatus}`,
        amount,
        estimatedCost: estimate,
        updatedBy: userEmail || 'Staff',
      });
      setRepairs((prev) => prev.map((r) => (r.trackingId === updated.trackingId ? updated : r)));
      setDraftNote((prev) => ({ ...prev, [job.trackingId]: '' }));
      setDraftAmount((prev) => ({ ...prev, [job.trackingId]: '' }));
    } catch {
      setError('Failed to save repair progress update.');
    } finally {
      setSavingId(null);
    }
  }

  async function handleDeleteRepair(id: string) {
    setSavingId(id);
    setError('');
    try {
      await deleteFirestoreRepair(id);
      setRepairs((prev) => prev.filter((r) => r.trackingId !== id));
      if (expandedId === id) setExpandedId(null);
    } catch {
      setError('Could not delete repair job.');
    } finally {
      setSavingId(null);
    }
  }

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(key);
      window.setTimeout(() => setCopiedId(''), 1800);
    } catch {
      // Ignore clipboard failure
    }
  }

  const visibleRepairs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return repairs.filter((job) => {
      if (statusFilter !== 'All' && job.currentStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        job.trackingId.toLowerCase().includes(q) ||
        job.customerName.toLowerCase().includes(q) ||
        job.customerPhone.toLowerCase().includes(q) ||
        job.acDetails.toLowerCase().includes(q)
      );
    });
  }, [repairs, searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="-mx-4 flex w-[calc(100%+2rem)] flex-wrap items-center justify-between gap-3 border-y border-slate-200 bg-white p-4 sm:mx-0 sm:w-full sm:rounded sm:border sm:p-5">
        <div>
          <h2 className="text-lg font-bold text-navy-dark">
            Workshop AC Repair Tracker ({repairs.length})
          </h2>
          <p className="text-sm text-slate-600">
            Generate a Tracking ID for customers and post live parts, cost, and repair updates.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowCreateForm((v) => !v)}
            className="site-btn-primary !min-h-[40px] !px-4 !text-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{showCreateForm ? 'Hide New Job Form' : 'New Repair ID'}</span>
          </button>
          <button
            type="button"
            onClick={() => void loadRepairs()}
            className="site-btn-outline !min-h-[40px] !px-4 !text-sm"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
        >
          {error}
        </div>
      )}

      {/* Create New Repair Job Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateRepair}
          className="-mx-4 w-[calc(100%+2rem)] space-y-4 border-y border-slate-200 bg-white p-5 sm:mx-0 sm:w-full sm:rounded sm:border sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h3 className="text-base font-bold text-navy-dark">
              Create New Repair Tracking ID
            </h3>
            <button
              type="button"
              onClick={() => setTrackingId(generateRepairTrackingId())}
              className="site-btn-outline !min-h-[34px] !px-3 !py-1 !text-xs"
            >
              Generate New ID
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="rep-id" className="mb-1 block text-sm font-semibold text-navy-dark">
                Tracking ID *
              </label>
              <input
                id="rep-id"
                type="text"
                required
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                className="site-input !min-h-[42px] font-bold uppercase tracking-wider"
              />
            </div>
            <div>
              <label htmlFor="rep-name" className="mb-1 block text-sm font-semibold text-navy-dark">
                Customer Name *
              </label>
              <input
                id="rep-name"
                type="text"
                required
                placeholder="Customer full name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="rep-phone" className="mb-1 block text-sm font-semibold text-navy-dark">
                Customer Phone *
              </label>
              <input
                id="rep-phone"
                type="tel"
                required
                placeholder="e.g. 98XXX XXXXX"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rep-ac" className="mb-1 block text-sm font-semibold text-navy-dark">
                AC Unit / Problem Description *
              </label>
              <input
                id="rep-ac"
                type="text"
                required
                placeholder="e.g. LG 1.5 Ton Split AC - PCB not powering on"
                value={acDetails}
                onChange={(e) => setAcDetails(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="rep-est" className="mb-1 block text-sm font-semibold text-navy-dark">
                Estimated Cost (Optional)
              </label>
              <input
                id="rep-est"
                type="text"
                placeholder="e.g. Rs. 1,500"
                value={estimatedCost}
                onChange={(e) => setEstimatedCost(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="rep-note" className="mb-1 block text-sm font-semibold text-navy-dark">
              Initial Note (Optional)
            </label>
            <input
              id="rep-note"
              type="text"
              placeholder="e.g. Indoor PCB and remote received at Selayur workshop"
              value={initialNote}
              onChange={(e) => setInitialNote(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>

          <button
            type="submit"
            disabled={creating}
            className="site-btn-primary !min-h-[44px] disabled:opacity-60"
          >
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span>{creating ? 'Creating Tracking ID...' : 'Create Tracking ID'}</span>
          </button>
        </form>
      )}

      {/* Search & Filter */}
      <div className="-mx-4 grid w-[calc(100%+2rem)] gap-3 border-y border-slate-200 bg-white p-4 sm:mx-0 sm:w-full sm:grid-cols-12 sm:items-center sm:rounded sm:border">
        <div className="relative sm:col-span-7">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Tracking ID, customer name, phone, AC issue..."
            className="site-input !min-h-[44px] !pl-10"
          />
        </div>
        <div className="sm:col-span-5">
          <select
            aria-label="Filter repair jobs by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | RepairStatus)}
            className="site-input !min-h-[44px]"
          >
            <option value="All">Status: All Repair Jobs</option>
            {REPAIR_STATUSES.map((st) => (
              <option key={st} value={st}>
                Status: {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Repair Jobs List */}
      {visibleRepairs.length === 0 ? (
        <div className="-mx-4 w-[calc(100%+2rem)] border-y border-slate-200 bg-white p-10 text-center sm:mx-0 sm:w-full sm:rounded sm:border">
          <p className="text-lg font-bold text-navy-dark">No repair jobs found</p>
          <p className="mt-1 text-sm text-slate-600">
            Create a new Tracking ID above when a customer drops off an AC unit for repair.
          </p>
        </div>
      ) : (
        <div className="-mx-4 w-[calc(100%+2rem)] divide-y divide-slate-200 overflow-hidden border-y border-slate-200 bg-white sm:mx-0 sm:w-full sm:rounded sm:border">
          {visibleRepairs.map((job) => {
            const isExpanded = expandedId === job.trackingId;
            const currentDraftStatus = draftStatus[job.trackingId] || job.currentStatus;
            const currentDraftEstimate =
              typeof draftEstimate[job.trackingId] === 'string'
                ? draftEstimate[job.trackingId]
                : job.estimatedCost;
            const origin =
              typeof window !== 'undefined'
                ? window.location.origin
                : 'https://vracmechanics.vercel.app';
            const trackLink = `${origin}/track?id=${encodeURIComponent(job.trackingId)}`;

            return (
              <article key={job.trackingId} className="bg-white">
                <div className="flex flex-col gap-3 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : job.trackingId)}
                    aria-expanded={isExpanded}
                    className="flex flex-1 items-start gap-3 text-left"
                  >
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded border border-navy-dark bg-navy-dark px-2.5 py-0.5 text-xs font-bold tracking-wider text-white">
                          {job.trackingId}
                        </span>
                        <span className="text-lg font-bold text-navy-dark">
                          {job.customerName}
                        </span>
                        <span className="rounded border border-sky-300 bg-steel-soft px-2.5 py-0.5 text-xs font-bold text-steel">
                          {job.currentStatus}
                        </span>
                        {job.estimatedCost && (
                          <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-warm">
                            {formatRupees(job.estimatedCost)}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-slate-700">{job.acDetails}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Phone: {job.customerPhone} · Updated {formatShortDate(job.updatedAt)}
                      </p>
                    </div>
                  </button>

                  <div className="flex flex-wrap items-center gap-2 pl-8 lg:pl-0">
                    <button
                      type="button"
                      onClick={() => void copyText(`id-${job.trackingId}`, job.trackingId)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-navy-dark hover:bg-slate-50"
                    >
                      {copiedId === `id-${job.trackingId}` ? (
                        <Check className="h-3.5 w-3.5 text-whatsapp" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copiedId === `id-${job.trackingId}` ? 'Copied ID' : 'Copy ID'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void copyText(`link-${job.trackingId}`, trackLink)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-navy-dark hover:bg-slate-50"
                    >
                      {copiedId === `link-${job.trackingId}` ? (
                        <Check className="h-3.5 w-3.5 text-whatsapp" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copiedId === `link-${job.trackingId}` ? 'Copied Link' : 'Copy Link'}
                      </span>
                    </button>

                    <a
                      href={buildTrackWhatsAppHref(job)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-btn-whatsapp !min-h-[38px] !px-3 !py-1.5 !text-xs"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>Send ID</span>
                    </a>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-200 bg-ice-bg p-4 sm:p-6">
                    <div className="grid gap-6 lg:grid-cols-12">
                      {/* Post New Progress Update */}
                      <div className="space-y-4 rounded border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-6">
                        <h3 className="text-base font-bold text-navy-dark">
                          Post Repair Progress Update
                        </h3>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor={`st-${job.trackingId}`}
                              className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
                            >
                              New Status
                            </label>
                            <select
                              id={`st-${job.trackingId}`}
                              value={currentDraftStatus}
                              onChange={(e) =>
                                setDraftStatus((prev) => ({
                                  ...prev,
                                  [job.trackingId]: e.target.value as RepairStatus,
                                }))
                              }
                              className="site-input !min-h-[42px]"
                            >
                              {REPAIR_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor={`est-${job.trackingId}`}
                              className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
                            >
                              Total / Estimate (Rs.)
                            </label>
                            <input
                              id={`est-${job.trackingId}`}
                              type="text"
                              placeholder="e.g. Rs. 2,200"
                              value={currentDraftEstimate}
                              onChange={(e) =>
                                setDraftEstimate((prev) => ({
                                  ...prev,
                                  [job.trackingId]: e.target.value,
                                }))
                              }
                              className="site-input !min-h-[42px]"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor={`amt-${job.trackingId}`}
                            className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
                          >
                            Part / Work Cost for This Step (Optional)
                          </label>
                          <input
                            id={`amt-${job.trackingId}`}
                            type="text"
                            placeholder="e.g. Rs. 850"
                            value={draftAmount[job.trackingId] || ''}
                            onChange={(e) =>
                              setDraftAmount((prev) => ({
                                ...prev,
                                [job.trackingId]: e.target.value,
                              }))
                            }
                            className="site-input !min-h-[42px]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`note-${job.trackingId}`}
                            className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
                          >
                            Progress Note (Customer will see this)
                          </label>
                          <textarea
                            id={`note-${job.trackingId}`}
                            rows={3}
                            placeholder="e.g. Ordered outdoor fan motor (waiting 1 day), changed capacitor Rs. 650..."
                            value={draftNote[job.trackingId] || ''}
                            onChange={(e) =>
                              setDraftNote((prev) => ({
                                ...prev,
                                [job.trackingId]: e.target.value,
                              }))
                            }
                            className="site-input"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            disabled={savingId === job.trackingId}
                            onClick={() => void handlePostUpdate(job)}
                            className="site-btn-primary !min-h-[42px] !px-4 !text-sm disabled:opacity-60"
                          >
                            <Send className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {savingId === job.trackingId ? 'Saving...' : 'Post Update'}
                            </span>
                          </button>

                          {role === 'admin' && (
                            <button
                              type="button"
                              disabled={savingId === job.trackingId}
                              onClick={() => void handleDeleteRepair(job.trackingId)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-red-300 bg-white px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                              <span>Delete Job</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* History Log */}
                      <div className="space-y-3 rounded border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-6">
                        <h3 className="text-base font-bold text-navy-dark">
                          Customer Visible Timeline ({job.updates.length})
                        </h3>
                        <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
                          {job.updates.map((u, idx) => (
                            <div
                              key={u.id || idx}
                              className="rounded border border-slate-200 bg-slate-50 p-3 text-sm"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <span className="font-bold text-navy-dark">
                                  {u.status}
                                  {u.amount ? ` · ${formatRupees(u.amount)}` : ''}
                                </span>
                                <span className="text-xs text-slate-500">
                                  {formatShortDate(u.createdAt)}
                                </span>
                              </div>
                              <p className="mt-1 text-slate-700">{u.note}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
