'use client';

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronDown,
  Phone,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { AMC_PLANS } from '../data/amcPlans';
import type { UserRole } from '../lib/adminAuth';
import {
  createFirestoreAmc,
  deleteFirestoreAmc,
  listFirestoreAmcs,
  listFirestoreEnquiries,
  makeNextAmcId,
  updateFirestoreAmc,
  type AmcComplaintEntry,
  type AmcRecord,
  type AmcServiceEntry,
} from '../lib/firebaseDb';
import type { EnquiryRecord } from '../lib/enquiryStore';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AmcManagerClientProps {
  role: UserRole;
  userEmail: string;
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function addOneYearMinusOneDay(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  d.setFullYear(d.getFullYear() + 1);
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function formatDisplayDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getAmcExpiryState(expiryIso: string): 'active' | 'expiring' | 'expired' {
  const exp = new Date(expiryIso);
  if (Number.isNaN(exp.getTime())) return 'active';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 'expired';
  if (diffDays <= 30) return 'expiring';
  return 'active';
}

function buildAmcWhatsAppCardHref(item: AmcRecord): string {
  let digits = item.customerPhone.replace(/\D/g, '');
  if (digits.length === 10) digits = `91${digits}`;
  const msg = encodeURIComponent(
    `*VR AC TECHNICIANS - AMC DIGITAL CARD*\n\n` +
      `AMC ID: *${item.amcId}*\n` +
      `Customer: ${item.customerName}\n` +
      `AC Details: ${[item.acBrand, item.acCapacity, item.acType].filter(Boolean).join(' · ')}\n` +
      (item.acSerialNumber ? `AC Serial Number: ${item.acSerialNumber}\n` : '') +
      `Package: *${item.packageName}* (${item.amountPaid})\n` +
      `Start Date: ${formatDisplayDate(item.startDate)}\n` +
      `Expiry Date: ${formatDisplayDate(item.expiryDate)}\n` +
      `Services Included: ${item.totalServices} / year\n\n` +
      `For priority support or complaint visits, call +91 8122 130 646.`
  );
  return `https://wa.me/${digits}?text=${msg}`;
}

function buildExpiryReminderWhatsAppHref(item: AmcRecord): string {
  let digits = item.customerPhone.replace(/\D/g, '');
  if (digits.length === 10) digits = `91${digits}`;
  const msg = encodeURIComponent(
    `Hello ${item.customerName},\n\n` +
      `This is a friendly reminder from *VR AC Technicians* that your ${item.packageName} (*${item.amcId}*) for ${item.acBrand} ${item.acCapacity} ${item.acType} expires on *${formatDisplayDate(item.expiryDate)}*.\n\n` +
      `Reply or call +91 8122 130 646 to renew your AMC for uninterrupted priority service.`
  );
  return `https://wa.me/${digits}?text=${msg}`;
}

function printAmcReceiptAndCard(item: AmcRecord) {
  const win = window.open('', '_blank', 'width=900,height=720');
  if (!win) {
    window.print();
    return;
  }
  const completedCount = item.services.filter((s) => s.status === 'Completed').length;
  win.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>${item.amcId} - VR AC Technicians AMC Receipt & Digital Card</title>
        <style>
          body { font-family: Arial, sans-serif; color: #0f2d52; padding: 28px; max-width: 740px; margin: 0 auto; }
          .card { border: 2px solid #0f2d52; border-radius: 6px; padding: 24px; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #bae6fd; padding-bottom: 14px; }
          .badge { background: #0f2d52; color: #fff; padding: 6px 12px; font-weight: bold; border-radius: 4px; font-size: 14px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 18px; font-size: 14px; }
          .box { background: #f0f9ff; border: 1px solid #bae6fd; padding: 12px; border-radius: 4px; }
          .label { font-size: 11px; text-transform: uppercase; color: #475569; font-weight: bold; }
          .val { font-size: 15px; font-weight: bold; margin-top: 3px; }
          .footer { margin-top: 22px; font-size: 12px; color: #475569; border-top: 1px solid #cbd5e1; padding-top: 12px; display: flex; justify-content: space-between; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <div>
              <h1 style="margin:0;font-size:22px;">VR AC TECHNICIANS</h1>
              <p style="margin:4px 0 0;font-size:13px;color:#475569;">AMC Payment Receipt &amp; Digital Membership Card</p>
            </div>
            <div class="badge">${item.amcId}</div>
          </div>
          <div class="grid">
            <div class="box"><div class="label">Customer Name</div><div class="val">${item.customerName}</div></div>
            <div class="box"><div class="label">Mobile Number</div><div class="val">${item.customerPhone}</div></div>
            <div class="box"><div class="label">Address</div><div class="val">${item.address}</div></div>
            <div class="box"><div class="label">AC Unit</div><div class="val">${[item.acBrand, item.acCapacity, item.acType].filter(Boolean).join(' · ')}</div></div>
            ${item.acSerialNumber ? `<div class="box"><div class="label">AC Serial Number</div><div class="val">${item.acSerialNumber}</div></div>` : ''}
            <div class="box"><div class="label">AMC Package</div><div class="val">${item.packageName}</div></div>
            <div class="box"><div class="label">Amount Paid</div><div class="val">${item.amountPaid}</div></div>
            <div class="box"><div class="label">Start Date</div><div class="val">${formatDisplayDate(item.startDate)}</div></div>
            <div class="box"><div class="label">Expiry Date</div><div class="val">${formatDisplayDate(item.expiryDate)}</div></div>
          </div>
          <div class="box" style="margin-top:14px;">
            <div class="label">AMC Summary</div>
            <div class="val" style="font-weight:normal;margin-top:6px;">
              Total Services: <strong>${item.totalServices}</strong> &nbsp;|&nbsp;
              Completed: <strong>${completedCount}</strong> &nbsp;|&nbsp;
              Remaining: <strong>${Math.max(0, item.totalServices - completedCount)}</strong> &nbsp;|&nbsp;
              Complaint Visits Used: <strong>${item.complaints.length} / ${item.maxComplaints}</strong>
            </div>
          </div>
          <div class="footer">
            <span>Priority Support: +91 8122 130 646 · info@vractechnicians.com</span>
            <span>Chennai, Tamil Nadu</span>
          </div>
        </div>
        <script>window.onload = function() { window.print(); };</script>
      </body>
    </html>
  `);
  win.document.close();
}

export function AmcManagerClient({ role, userEmail }: AmcManagerClientProps) {
  const [amcs, setAmcs] = useState<AmcRecord[]>([]);
  const [amcBookings, setAmcBookings] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showRegister, setShowRegister] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'expiring' | 'expired'>('all');

  // Register form state
  const [amcId, setAmcId] = useState('VR-AMC-0001');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [acBrand, setAcBrand] = useState('');
  const [acSerialNumber, setAcSerialNumber] = useState('');
  const [acCapacity, setAcCapacity] = useState('1.5 Ton');
  const [acType, setAcType] = useState('Split AC');
  const [packageName, setPackageName] = useState('Standard AMC');
  const [amountPaid, setAmountPaid] = useState('Rs. 2,499');
  const [startDate, setStartDate] = useState(() => getTodayIso());
  const [expiryDate, setExpiryDate] = useState(() => addOneYearMinusOneDay(getTodayIso()));
  const [totalServices, setTotalServices] = useState(3);
  const [maxComplaints, setMaxComplaints] = useState(6);
  const [saving, setSaving] = useState(false);

  // Per-record service & complaint draft inputs
  const [svcDate, setSvcDate] = useState<Record<string, string>>({});
  const [svcTitle, setSvcTitle] = useState<Record<string, string>>({});
  const [svcStatus, setSvcStatus] = useState<Record<string, 'Completed' | 'Pending'>>({});
  const [cmpDate, setCmpDate] = useState<Record<string, string>>({});
  const [cmpIssue, setCmpIssue] = useState<Record<string, string>>({});
  const [cmpResolution, setCmpResolution] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadAmcs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [items, allEnquiries] = await Promise.all([
        listFirestoreAmcs(),
        listFirestoreEnquiries().catch(() => [] as EnquiryRecord[]),
      ]);
      setAmcs(items);
      setAmcId(makeNextAmcId(items));
      setAmcBookings(
        allEnquiries.filter((e) => e.service.toLowerCase().includes('amc'))
      );
    } catch {
      setError('Unable to load AMC records from Firestore.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAmcs();
  }, [loadAmcs]);

  function handlePackageChange(nextPkgName: string) {
    setPackageName(nextPkgName);
    const plan = AMC_PLANS.find((p) => p.name === nextPkgName);
    if (plan) {
      setAmountPaid(plan.price);
      setTotalServices(plan.servicesPerYear);
      setMaxComplaints(plan.maxComplaints);
    }
  }

  async function handleCreateAmc(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!customerName.trim() || customerPhone.replace(/\s+/g, '').length < 8 || !address.trim()) {
      setError('Customer name, valid mobile number, and address are required.');
      return;
    }

    setSaving(true);
    try {
      const created = await createFirestoreAmc({
        amcId,
        customerName,
        customerPhone,
        address,
        acBrand,
        acSerialNumber,
        acCapacity,
        acType,
        packageName,
        amountPaid,
        startDate,
        expiryDate,
        totalServices,
        maxComplaints,
        createdBy: userEmail || 'Admin',
      });
      const nextList = [created, ...amcs];
      setAmcs(nextList);
      setExpandedId(created.amcId);
      setAmcId(makeNextAmcId(nextList));
      setCustomerName('');
      setCustomerPhone('');
      setAddress('');
      setAcBrand('');
      setAcSerialNumber('');
    } catch {
      setError('Could not register AMC record in Firestore.');
    } finally {
      setSaving(false);
    }
  }

  async function handleAddService(item: AmcRecord) {
    const title = (svcTitle[item.amcId] || '').trim();
    if (!title) {
      setError('Please enter a service description (e.g. First Service - Deep Cleaning).');
      return;
    }
    const entry: AmcServiceEntry = {
      id: `${Date.now()}`,
      date: svcDate[item.amcId] || getTodayIso(),
      title,
      status: svcStatus[item.amcId] || 'Completed',
    };
    const nextServices = [...item.services, entry];
    setBusyId(item.amcId);
    setError('');
    try {
      const updatedAt = await updateFirestoreAmc(item.amcId, { services: nextServices });
      setAmcs((prev) =>
        prev.map((a) => (a.amcId === item.amcId ? { ...a, services: nextServices, updatedAt } : a))
      );
      setSvcTitle((prev) => ({ ...prev, [item.amcId]: '' }));
    } catch {
      setError('Could not save service history entry.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggleServiceStatus(item: AmcRecord, serviceId: string) {
    const nextServices = item.services.map((s) =>
      s.id === serviceId
        ? { ...s, status: (s.status === 'Completed' ? 'Pending' : 'Completed') as 'Completed' | 'Pending' }
        : s
    );
    setBusyId(item.amcId);
    try {
      const updatedAt = await updateFirestoreAmc(item.amcId, { services: nextServices });
      setAmcs((prev) =>
        prev.map((a) => (a.amcId === item.amcId ? { ...a, services: nextServices, updatedAt } : a))
      );
    } catch {
      setError('Could not update service status.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleAddComplaint(item: AmcRecord) {
    const issue = (cmpIssue[item.amcId] || '').trim();
    if (!issue) {
      setError('Please describe the complaint issue before logging.');
      return;
    }
    const entry: AmcComplaintEntry = {
      id: `${Date.now()}`,
      date: cmpDate[item.amcId] || getTodayIso(),
      issue,
      resolution: (cmpResolution[item.amcId] || '').trim() || 'Technician visited',
    };
    const nextComplaints = [...item.complaints, entry];
    setBusyId(item.amcId);
    setError('');
    try {
      const updatedAt = await updateFirestoreAmc(item.amcId, { complaints: nextComplaints });
      setAmcs((prev) =>
        prev.map((a) =>
          a.amcId === item.amcId ? { ...a, complaints: nextComplaints, updatedAt } : a
        )
      );
      setCmpIssue((prev) => ({ ...prev, [item.amcId]: '' }));
      setCmpResolution((prev) => ({ ...prev, [item.amcId]: '' }));
    } catch {
      setError('Could not log complaint visit.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleRenewOneYear(item: AmcRecord) {
    const nextStart = getTodayIso();
    const nextExpiry = addOneYearMinusOneDay(nextStart);
    setBusyId(item.amcId);
    setError('');
    try {
      const updatedAt = await updateFirestoreAmc(item.amcId, {
        startDate: nextStart,
        expiryDate: nextExpiry,
        services: [],
        complaints: [],
      });
      setAmcs((prev) =>
        prev.map((a) =>
          a.amcId === item.amcId
            ? {
                ...a,
                startDate: nextStart,
                expiryDate: nextExpiry,
                services: [],
                complaints: [],
                updatedAt,
              }
            : a
        )
      );
    } catch {
      setError('Could not renew AMC for 1 year.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteAmc(id: string) {
    setBusyId(id);
    try {
      await deleteFirestoreAmc(id);
      setAmcs((prev) => prev.filter((a) => a.amcId !== id));
      if (expandedId === id) setExpandedId(null);
    } catch {
      setError('Could not delete AMC record.');
    } finally {
      setBusyId(null);
    }
  }

  const expiringSoonCount = useMemo(
    () => amcs.filter((a) => getAmcExpiryState(a.expiryDate) === 'expiring').length,
    [amcs]
  );

  const visibleAmcs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return amcs.filter((item) => {
      const st = getAmcExpiryState(item.expiryDate);
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (!q) return true;
      return (
        item.amcId.toLowerCase().includes(q) ||
        item.customerName.toLowerCase().includes(q) ||
        item.customerPhone.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q) ||
        item.acBrand.toLowerCase().includes(q)
      );
    });
  }, [amcs, searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="-mx-4 flex w-[calc(100%+2rem)] flex-wrap items-center justify-between gap-3 border-y border-slate-200 bg-white p-4 sm:mx-0 sm:w-full sm:rounded sm:border sm:p-5">
        <div>
          <h2 className="text-lg font-bold text-navy-dark">
            AMC Management System ({amcs.length})
          </h2>
          <p className="text-sm text-slate-600">
            Register AMC customers, track service &amp; complaint history, send WhatsApp Digital Cards, and manage renewals.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowRegister((v) => !v)}
            className="site-btn-primary !min-h-[40px] !px-4 !text-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{showRegister ? 'Hide Register Form' : 'Register New AMC'}</span>
          </button>
          <button
            type="button"
            onClick={() => void loadAmcs()}
            className="site-btn-outline !min-h-[40px] !px-4 !text-sm"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Expiry Reminder Banner */}
      {expiringSoonCount > 0 && (
        <div className="-mx-4 flex w-[calc(100%+2rem)] flex-wrap items-center justify-between gap-3 border-y border-amber-300 bg-amber-50 px-5 py-3.5 text-sm text-amber-950 sm:mx-0 sm:w-full sm:rounded sm:border">
          <div className="flex items-center gap-2.5">
            <Bell className="h-4 w-4 shrink-0 text-warm" aria-hidden="true" />
            <span>
              <strong>{expiringSoonCount}</strong> AMC contract{expiringSoonCount > 1 ? 's' : ''}{' '}
              expiring within 30 days. Send WhatsApp renewal reminders.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setStatusFilter('expiring')}
            className="font-bold text-warm underline underline-offset-4"
          >
            Show Expiring Soon
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
        >
          {error}
        </div>
      )}

      {/* Register New AMC Form */}
      {showRegister && (
        <form
          onSubmit={handleCreateAmc}
          className="-mx-4 w-[calc(100%+2rem)] space-y-4 border-y border-slate-200 bg-white p-5 sm:mx-0 sm:w-full sm:rounded sm:border sm:p-6"
        >
          <h3 className="border-b border-slate-200 pb-3 text-base font-bold text-navy-dark">
            Register New AMC Customer
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="amc-id" className="mb-1 block text-sm font-semibold text-navy-dark">
                Unique AMC ID *
              </label>
              <input
                id="amc-id"
                type="text"
                required
                value={amcId}
                onChange={(e) => setAmcId(e.target.value.toUpperCase())}
                className="site-input !min-h-[42px] font-bold uppercase"
              />
            </div>
            <div>
              <label htmlFor="amc-name" className="mb-1 block text-sm font-semibold text-navy-dark">
                Customer Name *
              </label>
              <input
                id="amc-name"
                type="text"
                required
                placeholder="e.g. Arun Kumar"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="amc-phone" className="mb-1 block text-sm font-semibold text-navy-dark">
                Mobile Number *
              </label>
              <input
                id="amc-phone"
                type="tel"
                required
                placeholder="e.g. 9876543210"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="amc-addr" className="mb-1 block text-sm font-semibold text-navy-dark">
                Address *
              </label>
              <input
                id="amc-addr"
                type="text"
                required
                placeholder="e.g. Madipakkam, Chennai"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>

            <div>
              <label htmlFor="amc-brand" className="mb-1 block text-sm font-semibold text-navy-dark">
                AC Brand
              </label>
              <input
                id="amc-brand"
                type="text"
                placeholder="e.g. Daikin"
                value={acBrand}
                onChange={(e) => setAcBrand(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="amc-serial" className="mb-1 block text-sm font-semibold text-navy-dark">
                AC Serial Number
              </label>
              <input
                id="amc-serial"
                type="text"
                maxLength={80}
                placeholder="Enter AC serial number"
                value={acSerialNumber}
                onChange={(e) => setAcSerialNumber(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="amc-cap" className="mb-1 block text-sm font-semibold text-navy-dark">
                AC Capacity
              </label>
              <input
                id="amc-cap"
                type="text"
                placeholder="e.g. 1.5 Ton"
                value={acCapacity}
                onChange={(e) => setAcCapacity(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="amc-type" className="mb-1 block text-sm font-semibold text-navy-dark">
                AC Type
              </label>
              <select
                id="amc-type"
                value={acType}
                onChange={(e) => setAcType(e.target.value)}
                className="site-input !min-h-[42px]"
              >
                <option value="Split AC">Split AC</option>
                <option value="Window AC">Window AC</option>
                <option value="Cassette AC">Cassette AC</option>
                <option value="VRF System">VRF System</option>
              </select>
            </div>
            <div>
              <label htmlFor="amc-pkg" className="mb-1 block text-sm font-semibold text-navy-dark">
                AMC Package
              </label>
              <select
                id="amc-pkg"
                value={packageName}
                onChange={(e) => handlePackageChange(e.target.value)}
                className="site-input !min-h-[42px]"
              >
                {AMC_PLANS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.price})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="amc-paid" className="mb-1 block text-sm font-semibold text-navy-dark">
                Amount Paid
              </label>
              <input
                id="amc-paid"
                type="text"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="amc-start" className="mb-1 block text-sm font-semibold text-navy-dark">
                Start Date
              </label>
              <input
                id="amc-start"
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setExpiryDate(addOneYearMinusOneDay(e.target.value));
                }}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div>
              <label htmlFor="amc-exp" className="mb-1 block text-sm font-semibold text-navy-dark">
                Expiry Date
              </label>
              <input
                id="amc-exp"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="site-input !min-h-[42px]"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={saving}
                className="site-btn-primary !min-h-[42px] w-full disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{saving ? 'Registering...' : 'Register AMC'}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Recent AMC Callback Bookings */}
      {amcBookings.length > 0 && (
        <div className="-mx-4 w-[calc(100%+2rem)] divide-y divide-slate-200 overflow-hidden border-y border-slate-200 bg-white sm:mx-0 sm:w-full sm:rounded sm:border">
          <div className="bg-ice-bg px-5 py-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-dark">
              AMC Booking &amp; Callback Requests ({amcBookings.length})
            </h3>
          </div>
          {amcBookings.slice(0, 10).map((bk) => {
            let waDigits = bk.phone.replace(/\D/g, '');
            if (waDigits.length === 10) waDigits = `91${waDigits}`;
            return (
              <div
                key={bk.id}
                className="flex flex-col justify-between gap-2 px-5 py-3.5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-navy-dark">{bk.name}</span>
                    <span className="rounded border border-sky-200 bg-ice-bg px-2 py-0.5 text-xs font-semibold text-steel">
                      {bk.service}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Mobile: {bk.phone}
                    {bk.locality ? ` · Area: ${bk.locality}` : ''} ·{' '}
                    {formatDisplayDate(bk.createdAt)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`tel:${bk.phone.replace(/[^+\d]/g, '')}`}
                    className="site-btn-warm !min-h-[34px] !px-3 !py-1 !text-xs"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  <a
                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                      `Hello ${bk.name}, thank you for requesting ${bk.service} with VR AC Technicians.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-btn-whatsapp !min-h-[34px] !px-3 !py-1 !text-xs"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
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
            placeholder="Search AMC ID, customer name, phone, address, brand..."
            className="site-input !min-h-[44px] !pl-10"
          />
        </div>
        <div className="sm:col-span-5">
          <select
            aria-label="Filter AMC by status"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | 'active' | 'expiring' | 'expired')
            }
            className="site-input !min-h-[44px]"
          >
            <option value="all">Status: All AMC Customers</option>
            <option value="active">Active AMC</option>
            <option value="expiring">Expiring Soon (30 Days)</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      {/* AMC Customer List */}
      {visibleAmcs.length === 0 ? (
        <div className="-mx-4 w-[calc(100%+2rem)] border-y border-slate-200 bg-white p-10 text-center sm:mx-0 sm:w-full sm:rounded sm:border">
          <p className="text-lg font-bold text-navy-dark">No AMC customers found</p>
          <p className="mt-1 text-sm text-slate-600">
            Register a new AMC customer above to generate their unique AMC ID and Digital Card.
          </p>
        </div>
      ) : (
        <div className="-mx-4 w-[calc(100%+2rem)] divide-y divide-slate-200 overflow-hidden border-y border-slate-200 bg-white sm:mx-0 sm:w-full sm:rounded sm:border">
          {visibleAmcs.map((item) => {
            const isExpanded = expandedId === item.amcId;
            const expiryState = getAmcExpiryState(item.expiryDate);
            const completedServices = item.services.filter((s) => s.status === 'Completed').length;
            const remainingServices = Math.max(0, item.totalServices - completedServices);

            return (
              <article key={item.amcId} className="bg-white">
                <div className="flex flex-col gap-3 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.amcId)}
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
                          {item.amcId}
                        </span>
                        <span className="text-lg font-bold text-navy-dark">
                          {item.customerName}
                        </span>
                        <span
                          className={`rounded border px-2.5 py-0.5 text-xs font-bold ${
                            expiryState === 'expired'
                              ? 'border-red-300 bg-red-50 text-red-700'
                              : expiryState === 'expiring'
                              ? 'border-amber-300 bg-amber-50 text-warm'
                              : 'border-emerald-300 bg-emerald-50 text-whatsapp'
                          }`}
                        >
                          {expiryState === 'expired'
                            ? 'Expired'
                            : expiryState === 'expiring'
                            ? 'Expiring Soon'
                            : 'Active AMC'}
                        </span>
                        <span className="rounded border border-sky-200 bg-ice-bg px-2.5 py-0.5 text-xs font-bold text-navy-dark">
                          {item.packageName} · {item.amountPaid}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-700">
                        {[item.acBrand, item.acCapacity, item.acType].filter(Boolean).join(' · ')} ·{' '}
                        {item.address}{item.acSerialNumber ? ` · Serial: ${item.acSerialNumber}` : ''}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Mobile: {item.customerPhone} · Services: {completedServices}/
                        {item.totalServices} · Complaints: {item.complaints.length}/
                        {item.maxComplaints} · Expiry: {formatDisplayDate(item.expiryDate)}
                      </p>
                    </div>
                  </button>

                  <div className="flex flex-wrap items-center gap-2 pl-8 lg:pl-0">
                    <a
                      href={buildAmcWhatsAppCardHref(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-btn-whatsapp !min-h-[38px] !px-3 !py-1.5 !text-xs"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>Digital Card</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => printAmcReceiptAndCard(item)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-navy-dark hover:bg-slate-50"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>AMC Receipt</span>
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="space-y-5 border-t border-slate-200 bg-ice-bg p-4 sm:p-6">
                    {/* AMC Summary Strip */}
                    <div className="grid grid-cols-2 gap-3 rounded border border-slate-200 bg-white p-4 sm:grid-cols-5">
                      <div>
                        <p className="text-xs font-semibold uppercase text-slate-500">Total Services</p>
                        <p className="text-lg font-bold text-navy-dark">{item.totalServices}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-slate-500">Completed</p>
                        <p className="text-lg font-bold text-whatsapp">{completedServices}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-slate-500">Remaining</p>
                        <p className="text-lg font-bold text-steel">{remainingServices}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-slate-500">Complaints Used</p>
                        <p className="text-lg font-bold text-navy-dark">
                          {item.complaints.length} / {item.maxComplaints}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-slate-500">Expiry Date</p>
                        <p className="text-sm font-bold text-navy-dark">
                          {formatDisplayDate(item.expiryDate)}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 lg:grid-cols-2">
                      {/* Service History */}
                      <div className="space-y-3 rounded border border-slate-200 bg-white p-4">
                        <h3 className="text-base font-bold text-navy-dark">
                          Service History ({item.services.length})
                        </h3>
                        <div className="space-y-2">
                          {item.services.length === 0 ? (
                            <p className="text-sm text-slate-500">No services logged yet.</p>
                          ) : (
                            item.services.map((svc, idx) => (
                              <div
                                key={svc.id}
                                className="flex items-center justify-between gap-2 rounded border border-slate-200 bg-slate-50 p-2.5 text-sm"
                              >
                                <div>
                                  <p className="font-bold text-navy-dark">
                                    {idx + 1}. {formatDisplayDate(svc.date)}
                                  </p>
                                  <p className="text-slate-700">{svc.title}</p>
                                </div>
                                <button
                                  type="button"
                                  disabled={busyId === item.amcId}
                                  onClick={() => void handleToggleServiceStatus(item, svc.id)}
                                  className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-bold ${
                                    svc.status === 'Completed'
                                      ? 'border-emerald-300 bg-emerald-50 text-whatsapp'
                                      : 'border-amber-300 bg-amber-50 text-warm'
                                  }`}
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  <span>{svc.status}</span>
                                </button>
                              </div>
                            ))
                          )}
                        </div>

                        <div className="grid gap-2 border-t border-slate-200 pt-3 sm:grid-cols-12">
                          <input
                            type="date"
                            value={svcDate[item.amcId] || getTodayIso()}
                            onChange={(e) =>
                              setSvcDate((prev) => ({ ...prev, [item.amcId]: e.target.value }))
                            }
                            className="site-input !min-h-[38px] !text-sm sm:col-span-4"
                          />
                          <input
                            type="text"
                            placeholder="e.g. Second Service - Deep Cleaning"
                            value={svcTitle[item.amcId] || ''}
                            onChange={(e) =>
                              setSvcTitle((prev) => ({ ...prev, [item.amcId]: e.target.value }))
                            }
                            className="site-input !min-h-[38px] !text-sm sm:col-span-5"
                          />
                          <select
                            value={svcStatus[item.amcId] || 'Completed'}
                            onChange={(e) =>
                              setSvcStatus((prev) => ({
                                ...prev,
                                [item.amcId]: e.target.value as 'Completed' | 'Pending',
                              }))
                            }
                            className="site-input !min-h-[38px] !text-sm sm:col-span-3"
                          >
                            <option value="Completed">Completed</option>
                            <option value="Pending">Pending</option>
                          </select>
                        </div>
                        <button
                          type="button"
                          disabled={busyId === item.amcId}
                          onClick={() => void handleAddService(item)}
                          className="site-btn-primary !min-h-[38px] !px-4 !text-xs"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Service Entry</span>
                        </button>
                      </div>

                      {/* Complaint History */}
                      <div className="space-y-3 rounded border border-slate-200 bg-white p-4">
                        <h3 className="text-base font-bold text-navy-dark">
                          Complaint History ({item.complaints.length} / {item.maxComplaints})
                        </h3>
                        <div className="space-y-2">
                          {item.complaints.length === 0 ? (
                            <p className="text-sm text-slate-500">No complaint visits logged.</p>
                          ) : (
                            item.complaints.map((cmp, idx) => (
                              <div
                                key={cmp.id}
                                className="rounded border border-slate-200 bg-slate-50 p-2.5 text-sm"
                              >
                                <p className="font-bold text-navy-dark">
                                  {idx + 1}. {formatDisplayDate(cmp.date)} · {cmp.issue}
                                </p>
                                <p className="text-xs text-slate-600">Action: {cmp.resolution}</p>
                              </div>
                            ))
                          )}
                        </div>

                        <div className="grid gap-2 border-t border-slate-200 pt-3 sm:grid-cols-12">
                          <input
                            type="date"
                            value={cmpDate[item.amcId] || getTodayIso()}
                            onChange={(e) =>
                              setCmpDate((prev) => ({ ...prev, [item.amcId]: e.target.value }))
                            }
                            className="site-input !min-h-[38px] !text-sm sm:col-span-4"
                          />
                          <input
                            type="text"
                            placeholder="Complaint issue (e.g. Water leak)"
                            value={cmpIssue[item.amcId] || ''}
                            onChange={(e) =>
                              setCmpIssue((prev) => ({ ...prev, [item.amcId]: e.target.value }))
                            }
                            className="site-input !min-h-[38px] !text-sm sm:col-span-4"
                          />
                          <input
                            type="text"
                            placeholder="Resolution / action"
                            value={cmpResolution[item.amcId] || ''}
                            onChange={(e) =>
                              setCmpResolution((prev) => ({
                                ...prev,
                                [item.amcId]: e.target.value,
                              }))
                            }
                            className="site-input !min-h-[38px] !text-sm sm:col-span-4"
                          />
                        </div>
                        <button
                          type="button"
                          disabled={busyId === item.amcId}
                          onClick={() => void handleAddComplaint(item)}
                          className="site-btn-outline !min-h-[38px] !px-4 !text-xs"
                        >
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>Log Complaint Visit</span>
                        </button>
                      </div>
                    </div>

                    {/* Renewal, Expiry Reminder & Delete */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={buildExpiryReminderWhatsAppHref(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-warm hover:bg-amber-100"
                        >
                          <Bell className="h-3.5 w-3.5" />
                          <span>Send Expiry Reminder (WhatsApp)</span>
                        </a>
                        <button
                          type="button"
                          disabled={busyId === item.amcId}
                          onClick={() => void handleRenewOneYear(item)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-sky-300 bg-white px-3 py-1.5 text-xs font-bold text-navy-dark hover:bg-sky-50"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Renew (+1 Year)</span>
                        </button>
                      </div>

                      {role === 'admin' && (
                        <button
                          type="button"
                          disabled={busyId === item.amcId}
                          onClick={() => void handleDeleteAmc(item.amcId)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-red-300 bg-white px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete AMC</span>
                        </button>
                      )}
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
