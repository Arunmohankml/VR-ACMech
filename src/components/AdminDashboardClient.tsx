'use client';

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Award,
  ChevronDown,
  Eye,
  EyeOff,
  FileText,
  Lock,
  LogOut,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { AC_SERVICES } from '../data/services';
import type { UserRole } from '../lib/adminAuth';
import { setStoredAuthState } from '../lib/adminClientAuth';
import type { EnquiryRecord, EnquiryStatus } from '../lib/enquiryStore';
import { CertificateGeneratorClient } from './CertificateGeneratorClient';
import { ReceiptGeneratorClient } from './ReceiptGeneratorClient';
import { WhatsAppIcon } from './WhatsAppIcon';

type SortOption = 'newest' | 'oldest' | 'name-asc' | 'status';

const STATUS_ORDER: Record<EnquiryStatus, number> = {
  New: 0,
  'In Progress': 1,
  Completed: 2,
};

function formatEnquiryDate(iso: string): string {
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

function buildCustomerPhoneHref(phone: string): string {
  const cleaned = phone.replace(/[^+\d]/g, '');
  return `tel:${cleaned}`;
}

function buildCustomerWhatsAppHref(item: EnquiryRecord): string {
  let digits = item.phone.replace(/\D/g, '');
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  const msg = encodeURIComponent(
    `Hello ${item.name}, thank you for contacting VR AC Technicians regarding ${item.service}. How can we assist you today?`
  );
  return `https://wa.me/${digits}?text=${msg}`;
}

function buildCustomerMailHref(item: EnquiryRecord): string {
  const subject = encodeURIComponent(`VR AC Technicians: ${item.service} Enquiry`);
  const body = encodeURIComponent(
    `Hello ${item.name},\n\nThank you for reaching out to VR AC Technicians in Chennai regarding ${item.service}.\n\nRegards,\nVR AC Technicians`
  );
  return `mailto:${item.email}?subject=${subject}&body=${body}`;
}

export function AdminDashboardClient() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loginRole, setLoginRole] = useState<UserRole>('admin');
  const [adminTab, setAdminTab] = useState<'enquiries' | 'receipt' | 'certificate'>('enquiries');

  // Login fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [actionError, setActionError] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Note draft state
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  // Quick walk-in/manual entry drawer
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newService, setNewService] = useState('AC General Service');
  const [newLocality, setNewLocality] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const loadEnquiries = useCallback(async () => {
    setLoadingEnquiries(true);
    setActionError('');
    try {
      const res = await fetch('/api/enquiries', { cache: 'no-store' });
      if (res.status === 401) {
        setAuthenticated(false);
        setRole(null);
        setStoredAuthState(false, null);
        return;
      }
      if (!res.ok) {
        setActionError('Unable to load enquiries right now.');
        return;
      }
      const data = (await res.json()) as { enquiries: EnquiryRecord[] };
      setEnquiries(data.enquiries || []);
    } catch {
      setActionError('Network error loading enquiries.');
    } finally {
      setLoadingEnquiries(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/session', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean; role?: UserRole | null }) => {
        const authed = Boolean(data.authenticated && data.role);
        const sessionRole = authed ? data.role ?? null : null;
        setAuthenticated(authed);
        setRole(sessionRole);
        setStoredAuthState(authed, sessionRole);
        if (authed && sessionRole === 'admin') {
          void loadEnquiries();
        }
      })
      .catch(() => {
        setAuthenticated(false);
        setRole(null);
      })
      .finally(() => setCheckingSession(false));
  }, [loadEnquiries]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role: loginRole }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        authenticated?: boolean;
        role?: UserRole;
        error?: string;
      };
      if (!res.ok || !data.authenticated || !data.role) {
        setLoginError(data.error || 'Invalid credentials.');
        return;
      }
      setAuthenticated(true);
      setRole(data.role);
      setStoredAuthState(true, data.role);
      setPassword('');
      if (data.role === 'admin') {
        setAdminTab('enquiries');
        await loadEnquiries();
      } else {
        setAdminTab('receipt');
      }
    } catch {
      setLoginError('Unable to sign in right now. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout(targetLoginRole?: UserRole) {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => undefined);
    setAuthenticated(false);
    setRole(null);
    setStoredAuthState(false, null);
    setEnquiries([]);
    setUsername('');
    setPassword('');
    if (targetLoginRole) {
      setLoginRole(targetLoginRole);
    }
  }

  async function handleStatusChange(id: string, status: EnquiryStatus) {
    setSavingId(id);
    setActionError('');
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        setActionError('Could not update enquiry status.');
        return;
      }
      const data = (await res.json()) as { enquiry: EnquiryRecord };
      setEnquiries((prev) => prev.map((item) => (item.id === id ? data.enquiry : item)));
    } catch {
      setActionError('Network error updating status.');
    } finally {
      setSavingId(null);
    }
  }

  async function handleSaveNote(id: string) {
    const draft = noteDrafts[id];
    if (typeof draft !== 'string') return;
    setSavingId(id);
    setActionError('');
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminNotes: draft }),
      });
      if (!res.ok) {
        setActionError('Could not save notes.');
        return;
      }
      const data = (await res.json()) as { enquiry: EnquiryRecord };
      setEnquiries((prev) => prev.map((item) => (item.id === id ? data.enquiry : item)));
    } catch {
      setActionError('Network error saving notes.');
    } finally {
      setSavingId(null);
    }
  }

  async function handleDelete(id: string) {
    setSavingId(id);
    setActionError('');
    try {
      const res = await fetch(`/api/enquiries/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        setActionError('Could not delete enquiry.');
        return;
      }
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      if (expandedId === id) setExpandedId(null);
    } catch {
      setActionError('Network error deleting enquiry.');
    } finally {
      setSavingId(null);
    }
  }

  async function handleAddManual(e: FormEvent) {
    e.preventDefault();
    if (!newName.trim() || newPhone.replace(/\s+/g, '').length < 8) {
      setActionError('Customer name and valid phone number are required.');
      return;
    }
    setActionError('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName,
          phone: newPhone,
          email: newEmail,
          service: newService,
          locality: newLocality,
          message: newMessage,
        }),
      });
      if (!res.ok) {
        setActionError('Could not save walk-in enquiry.');
        return;
      }
      const data = (await res.json()) as { enquiry: EnquiryRecord };
      setEnquiries((prev) => [data.enquiry, ...prev]);
      setNewName('');
      setNewPhone('');
      setNewEmail('');
      setNewLocality('');
      setNewMessage('');
      setShowAddForm(false);
    } catch {
      setActionError('Network error adding enquiry.');
    }
  }

  const stats = useMemo(() => {
    const counts = { total: enquiries.length, newCount: 0, inProgress: 0, completed: 0 };
    for (const item of enquiries) {
      if (item.status === 'New') counts.newCount += 1;
      else if (item.status === 'In Progress') counts.inProgress += 1;
      else if (item.status === 'Completed') counts.completed += 1;
    }
    return counts;
  }, [enquiries]);

  const visibleEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = enquiries.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.service.toLowerCase().includes(q) ||
        item.locality.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'status') {
        const diff = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
        return diff !== 0
          ? diff
          : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [enquiries, searchQuery, statusFilter, sortBy]);

  if (checkingSession) {
    return (
      <section className="site-section bg-ice-bg">
        <div className="site-container">
          <div className="mx-auto max-w-md rounded border border-slate-200 bg-white p-8 text-center text-base text-slate-600">
            Checking admin session...
          </div>
        </div>
      </section>
    );
  }

  if (!authenticated || !role) {
    return (
      <section className="site-section bg-ice-bg">
        <div className="site-container">
          <div className="mx-auto max-w-md rounded border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded bg-navy-dark text-white">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-xl font-bold text-navy-dark">
                  {loginRole === 'admin' ? 'Admin Sign In' : 'Staff Sign In'}
                </h1>
                <p className="text-sm text-slate-600">
                  {loginRole === 'admin'
                    ? 'Full access to Enquiries & Receipt Generator'
                    : 'Staff access for Receipt Generator only'}
                </p>
              </div>
            </div>

            {/* Role Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Select login role"
              className="mt-4 grid grid-cols-2 border-b border-slate-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={loginRole === 'admin'}
                onClick={() => {
                  setLoginRole('admin');
                  setLoginError('');
                }}
                className={`border-b-2 py-2.5 text-sm font-bold transition ${
                  loginRole === 'admin'
                    ? 'border-navy-dark text-navy-dark'
                    : 'border-transparent text-slate-500 hover:text-navy-dark'
                }`}
              >
                Admin Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={loginRole === 'staff'}
                onClick={() => {
                  setLoginRole('staff');
                  setLoginError('');
                }}
                className={`border-b-2 py-2.5 text-sm font-bold transition ${
                  loginRole === 'staff'
                    ? 'border-navy-dark text-navy-dark'
                    : 'border-transparent text-slate-500 hover:text-navy-dark'
                }`}
              >
                Staff Login
              </button>
            </div>

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              {loginError && (
                <div
                  role="alert"
                  className="rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
                >
                  {loginError}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-username"
                  className="mb-1.5 block text-base font-semibold text-navy-dark"
                >
                  Username
                </label>
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={loginRole === 'admin' ? 'Enter admin username' : 'Enter staff username'}
                  className="site-input"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-base font-semibold text-navy-dark"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="site-input pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1.5 text-slate-600 hover:text-navy-dark"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="site-btn-primary w-full disabled:opacity-60"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>
                  {loggingIn
                    ? 'Signing in...'
                    : loginRole === 'admin'
                    ? 'Sign In as Admin'
                    : 'Sign In as Staff'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="site-section bg-ice-bg">
      <div className="site-container space-y-6">
        {/* Top Control Bar */}
        <div className="no-print -mx-4 flex w-[calc(100%+2rem)] flex-col justify-between gap-4 border-y border-slate-200 bg-white p-5 sm:mx-0 sm:w-full sm:flex-row sm:items-center sm:rounded sm:border sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-steel">
              VR AC Technicians · {role === 'admin' ? 'Admin Portal' : 'Staff Portal'}
            </p>
            <h1 className="mt-0.5 text-2xl font-bold text-navy-dark">
              {role === 'staff'
                ? 'Staff Receipt Generator'
                : adminTab === 'receipt'
                ? 'Service Receipt Generator'
                : adminTab === 'certificate'
                ? 'Experience Certificate Generator'
                : 'Customer Enquiries Dashboard'}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {role === 'admin' && adminTab === 'enquiries' && (
              <>
                <button
                  type="button"
                  onClick={() => setShowAddForm((v) => !v)}
                  className="site-btn-primary !min-h-[42px] !px-4 !text-sm"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Enquiry</span>
                </button>
                <button
                  type="button"
                  onClick={() => void loadEnquiries()}
                  className="site-btn-outline !min-h-[42px] !px-4 !text-sm"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${loadingEnquiries ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Refresh</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => void handleLogout(role === 'admin' ? 'staff' : 'admin')}
              className="site-btn-outline !min-h-[42px] !px-4 !text-sm"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>{role === 'admin' ? 'Switch to Staff' : 'Switch to Admin'}</span>
            </button>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="site-btn-outline !min-h-[42px] !border-red-300 !px-4 !text-sm !text-red-800 hover:!bg-red-50"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Admin Workspace Tabs (Admin sees both Enquiries & Receipt Generator; Staff sees only Receipt Generator) */}
        {role === 'admin' && (
          <div
            role="tablist"
            aria-label="Admin sections"
            className="no-print -mx-4 flex w-[calc(100%+2rem)] flex-wrap gap-1 border-y border-slate-300 bg-white px-4 pt-2 sm:mx-0 sm:w-full sm:border-t-0 sm:border-b"
          >
            <button
              type="button"
              role="tab"
              aria-selected={adminTab === 'enquiries'}
              onClick={() => setAdminTab('enquiries')}
              className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                adminTab === 'enquiries'
                  ? 'border-navy-dark text-navy-dark'
                  : 'border-transparent text-slate-600 hover:text-navy-dark'
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Customer Enquiries ({stats.total})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={adminTab === 'receipt'}
              onClick={() => setAdminTab('receipt')}
              className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                adminTab === 'receipt'
                  ? 'border-navy-dark text-navy-dark'
                  : 'border-transparent text-slate-600 hover:text-navy-dark'
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Receipt Generator</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={adminTab === 'certificate'}
              onClick={() => setAdminTab('certificate')}
              className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                adminTab === 'certificate'
                  ? 'border-navy-dark text-navy-dark'
                  : 'border-transparent text-slate-600 hover:text-navy-dark'
              }`}
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Certificate Generator</span>
            </button>
          </div>
        )}

        {(role === 'staff' || adminTab === 'receipt') && <ReceiptGeneratorClient />}

        {role === 'admin' && adminTab === 'certificate' && <CertificateGeneratorClient />}

        {role === 'admin' && adminTab === 'enquiries' && (
          <div className="space-y-6">

        {/* Summary Stats Strip */}
        <div className="-mx-4 grid w-[calc(100%+2rem)] grid-cols-2 divide-y divide-slate-200 overflow-hidden border-y border-slate-200 bg-white sm:mx-0 sm:w-full sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:rounded sm:border">
          <div className="p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Enquiries
            </p>
            <p className="mt-1 text-2xl font-bold text-navy-dark">{stats.total}</p>
          </div>
          <div className="border-l border-slate-200 p-4 sm:border-l-0 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-warm">New</p>
            <p className="mt-1 text-2xl font-bold text-navy-dark">{stats.newCount}</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-steel">
              In Progress
            </p>
            <p className="mt-1 text-2xl font-bold text-navy-dark">{stats.inProgress}</p>
          </div>
          <div className="border-l border-slate-200 p-4 sm:border-l-0 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-whatsapp">
              Completed
            </p>
            <p className="mt-1 text-2xl font-bold text-navy-dark">{stats.completed}</p>
          </div>
        </div>

        {/* Add Walk-in Enquiry Expandable Box */}
        {showAddForm && (
          <form
            onSubmit={handleAddManual}
            className="-mx-4 w-[calc(100%+2rem)] border-y border-slate-200 bg-white p-5 sm:mx-0 sm:w-full sm:rounded sm:border sm:p-6"
          >
            <h2 className="text-lg font-bold text-navy-dark">Record Phone / Walk-in Enquiry</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <input
                type="text"
                placeholder="Customer Name *"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="site-input"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                className="site-input"
                required
              />
              <input
                type="email"
                placeholder="Email (Optional)"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="site-input"
              />
              <select
                value={newService}
                onChange={(e) => setNewService(e.target.value)}
                className="site-input"
              >
                <option value="General AC Enquiry">General AC Enquiry</option>
                {AC_SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title}
                  </option>
                ))}
                <option value="AC Not Working">AC Not Working</option>
              </select>
              <input
                type="text"
                placeholder="Chennai Locality (e.g. Adyar)"
                value={newLocality}
                onChange={(e) => setNewLocality(e.target.value)}
                className="site-input"
              />
              <input
                type="text"
                placeholder="Notes / AC issue"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="site-input"
              />
            </div>
            <div className="mt-4 flex gap-3">
              <button type="submit" className="site-btn-primary !min-h-[44px]">
                Save Enquiry
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="site-btn-outline !min-h-[44px]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {actionError && (
          <div
            role="alert"
            className="rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
          >
            {actionError}
          </div>
        )}

        {/* Filter, Search, and Sort Toolbar */}
        <div className="-mx-4 grid w-[calc(100%+2rem)] gap-3 border-y border-slate-200 bg-white p-4 sm:mx-0 sm:w-full sm:grid-cols-12 sm:items-center sm:rounded sm:border">
          <div className="relative sm:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, phone, area, service..."
              aria-label="Search enquiries"
              className="site-input !min-h-[44px] !pl-10"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | EnquiryStatus)}
              className="site-input !min-h-[44px]"
            >
              <option value="All">Status: All Enquiries</option>
              <option value="New">Status: New</option>
              <option value="In Progress">Status: In Progress</option>
              <option value="Completed">Status: Completed</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              aria-label="Sort enquiries"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="site-input !min-h-[44px]"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="name-asc">Sort: Name (A to Z)</option>
              <option value="status">Sort: By Status</option>
            </select>
          </div>
        </div>

        {/* Expandable Enquiries List */}
        {visibleEnquiries.length === 0 ? (
          <div className="-mx-4 w-[calc(100%+2rem)] border-y border-slate-200 bg-white p-10 text-center sm:mx-0 sm:w-full sm:rounded sm:border">
            <p className="text-lg font-bold text-navy-dark">No enquiries found</p>
            <p className="mt-1.5 text-base text-slate-600">
              {enquiries.length === 0
                ? 'Customer requests submitted from the Contact Us page will appear here automatically.'
                : 'Try clearing your search or status filter.'}
            </p>
          </div>
        ) : (
          <div className="-mx-4 w-[calc(100%+2rem)] divide-y divide-slate-200 overflow-hidden border-y border-slate-200 bg-white sm:mx-0 sm:w-full sm:rounded sm:border">
            {visibleEnquiries.map((item) => {
              const isExpanded = expandedId === item.id;
              const noteValue =
                typeof noteDrafts[item.id] === 'string' ? noteDrafts[item.id] : item.adminNotes;

              const statusColor =
                item.status === 'Completed'
                  ? 'border-emerald-300 bg-emerald-50 text-whatsapp'
                  : item.status === 'In Progress'
                  ? 'border-sky-300 bg-steel-soft text-steel'
                  : 'border-amber-300 bg-amber-50 text-warm';

              return (
                <article key={item.id} className="vr-surface-hover bg-white">
                  {/* Summary Row */}
                  <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      aria-expanded={isExpanded}
                      className="flex flex-1 cursor-pointer items-start justify-between gap-3 text-left"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h2 className="text-lg font-bold text-navy-dark">{item.name}</h2>
                          <span
                            className={`inline-block rounded border px-2 py-0.5 text-xs font-bold ${statusColor}`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-slate-700">
                          {item.service}
                          {item.locality ? ` · ${item.locality}` : ''}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.phone} · {formatEnquiryDate(item.createdAt)}
                        </p>
                      </div>

                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                          isExpanded ? 'rotate-180 text-navy-dark' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Direct Call / WhatsApp / Mail Actions */}
                    <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                      <a
                        href={buildCustomerPhoneHref(item.phone)}
                        className="site-btn-warm !min-h-[40px] !px-3.5 !py-1.5 !text-sm"
                      >
                        <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      <a
                        href={buildCustomerWhatsAppHref(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="site-btn-whatsapp !min-h-[40px] !px-3.5 !py-1.5 !text-sm"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>WhatsApp</span>
                      </a>
                      {item.email ? (
                        <a
                          href={buildCustomerMailHref(item)}
                          className="site-btn-outline !min-h-[40px] !px-3.5 !py-1.5 !text-sm"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Mail</span>
                        </a>
                      ) : (
                        <span
                          title="No email provided by customer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-400"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>No Email</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Expandable Details Box */}
                  {isExpanded && (
                    <div className="border-t border-slate-200 bg-ice-bg p-4 sm:p-6">
                      <div className="grid gap-6 lg:grid-cols-12">
                        <div className="space-y-3 lg:col-span-7">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                              Customer Message
                            </p>
                            <p className="mt-1 rounded border border-slate-200 bg-white p-3.5 text-base text-slate-800">
                              {item.message || 'No additional message provided.'}
                            </p>
                          </div>

                          <div className="grid gap-3 text-sm sm:grid-cols-2">
                            <div className="rounded border border-slate-200 bg-white p-3">
                              <span className="font-semibold text-slate-500">Phone: </span>
                              <span className="font-bold text-navy-dark">{item.phone}</span>
                            </div>
                            <div className="rounded border border-slate-200 bg-white p-3">
                              <span className="font-semibold text-slate-500">Email: </span>
                              <span className="font-medium text-navy-dark">
                                {item.email || 'Not provided'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4 lg:col-span-5">
                          <div>
                            <label
                              htmlFor={`status-${item.id}`}
                              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                            >
                              Update Status
                            </label>
                            <select
                              id={`status-${item.id}`}
                              value={item.status}
                              disabled={savingId === item.id}
                              onChange={(e) =>
                                void handleStatusChange(
                                  item.id,
                                  e.target.value as EnquiryStatus
                                )
                              }
                              className="site-input !min-h-[42px]"
                            >
                              <option value="New">New</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </div>

                          <div>
                              <label
                              htmlFor={`notes-${item.id}`}
                              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                            >
                              Internal Technician Notes
                            </label>
                            <div className="flex gap-2">
                              <input
                                id={`notes-${item.id}`}
                                type="text"
                                value={noteValue}
                                onChange={(e) =>
                                  setNoteDrafts((prev) => ({
                                    ...prev,
                                    [item.id]: e.target.value,
                                  }))
                                }
                                placeholder="e.g. Scheduled visit tomorrow 10 AM"
                                className="site-input !min-h-[42px] flex-1"
                              />
                              <button
                                type="button"
                                disabled={savingId === item.id}
                                onClick={() => void handleSaveNote(item.id)}
                                className="site-btn-primary !min-h-[42px] !px-4 !text-sm"
                              >
                                Save
                              </button>
                            </div>
                          </div>

                          <div className="flex justify-end pt-1">
                            <button
                              type="button"
                              disabled={savingId === item.id}
                              onClick={() => void handleDelete(item.id)}
                              className="inline-flex items-center gap-1.5 rounded border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                              <span>Delete Enquiry</span>
                            </button>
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
        )}
      </div>
    </section>
  );
}
