'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  Award,
  ChevronDown,
  FileText,
  Lock,
  LogOut,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  Wrench,
} from 'lucide-react';
import { AC_SERVICES } from '../data/services';
import type { UserRole } from '../lib/adminAuth';
import { setStoredAuthState } from '../lib/adminClientAuth';
import type { EnquiryRecord, EnquiryStatus } from '../lib/enquiryStore';
import { firebaseAuth, googleProvider, MASTER_ADMIN_EMAIL } from '../lib/firebaseClient';
import {
  createFirestoreEnquiry,
  deleteFirestoreEnquiry,
  listAccessUsers,
  listFirestoreEnquiries,
  listLoginLogs,
  recordLoginLog,
  removeAccessUser,
  resolveUserAccess,
  updateFirestoreEnquiry,
  upsertAccessUser,
  type AccessUserRecord,
  type LoginLogRecord,
} from '../lib/firebaseDb';
import { AmcManagerClient } from './AmcManagerClient';
import { CertificateGeneratorClient } from './CertificateGeneratorClient';
import { ReceiptGeneratorClient } from './ReceiptGeneratorClient';
import { RepairTrackerManagerClient } from './RepairTrackerManagerClient';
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
  const [isMaster, setIsMaster] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [accessDeniedEmail, setAccessDeniedEmail] = useState('');
  const [adminTab, setAdminTab] = useState<
    'enquiries' | 'repairs' | 'amc' | 'receipt' | 'certificate' | 'team'
  >('enquiries');
  const [staffTab, setStaffTab] = useState<'receipt' | 'repairs' | 'amc'>('receipt');

  // Google Login state
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const loggedSignInRef = useRef<string | null>(null);

  // Team & Login Logs state (Master only)
  const [accessUsers, setAccessUsers] = useState<AccessUserRecord[]>([]);
  const [loginLogs, setLoginLogs] = useState<LoginLogRecord[]>([]);
  const [loadingTeam, setLoadingTeam] = useState(false);
  const [teamEmail, setTeamEmail] = useState('');
  const [teamRole, setTeamRole] = useState<UserRole>('staff');
  const [teamSaving, setTeamSaving] = useState(false);
  const [teamError, setTeamError] = useState('');
  const [teamSuccess, setTeamSuccess] = useState('');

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
      const items = await listFirestoreEnquiries();
      setEnquiries(items);
    } catch {
      setActionError('Unable to load enquiries from Firestore. Check Firestore rules or network.');
    } finally {
      setLoadingEnquiries(false);
    }
  }, []);

  const loadTeamData = useCallback(async () => {
    setLoadingTeam(true);
    setTeamError('');
    try {
      const [users, logs] = await Promise.all([listAccessUsers(), listLoginLogs(25)]);
      setAccessUsers(users);
      setLoginLogs(logs);
    } catch {
      setTeamError('Unable to load team access list or login logs.');
    } finally {
      setLoadingTeam(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, async (user) => {
      if (!user || !user.email) {
        setAuthenticated(false);
        setRole(null);
        setIsMaster(false);
        setUserEmail('');
        setUserName('');
        setStoredAuthState(false, null);
        setCheckingSession(false);
        return;
      }

      try {
        const access = await resolveUserAccess(user.email);
        if (!access.authorized || !access.role) {
          setAuthenticated(false);
          setRole(null);
          setIsMaster(false);
          setUserEmail('');
          setUserName('');
          setAccessDeniedEmail(user.email);
          setStoredAuthState(false, null);
          setCheckingSession(false);
          return;
        }

        const cleanEmail = user.email.trim().toLowerCase();
        setAccessDeniedEmail('');
        setAuthenticated(true);
        setRole(access.role);
        setIsMaster(access.isMaster);
        setUserEmail(cleanEmail);
        setUserName(user.displayName || cleanEmail);
        setStoredAuthState(true, access.role);

        if (loggedSignInRef.current !== cleanEmail) {
          loggedSignInRef.current = cleanEmail;
          void recordLoginLog({
            email: cleanEmail,
            name: user.displayName || cleanEmail,
            role: access.role,
          }).catch(() => undefined);
        }

        if (access.role === 'admin') {
          setAdminTab((prev) => (prev === 'team' && !access.isMaster ? 'enquiries' : prev));
          await loadEnquiries();
          if (access.isMaster) {
            await loadTeamData();
          }
        } else {
          setAdminTab('receipt');
        }
      } catch {
        setLoginError('Unable to verify your Google account permissions right now.');
        setAuthenticated(false);
        setRole(null);
        setStoredAuthState(false, null);
      } finally {
        setCheckingSession(false);
      }
    });

    return () => unsubscribe();
  }, [loadEnquiries, loadTeamData]);

  async function handleGoogleLogin() {
    setLoginError('');
    setAccessDeniedEmail('');
    setLoggingIn(true);
    try {
      loggedSignInRef.current = null;
      await signInWithPopup(firebaseAuth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user') {
        setLoginError('Google sign-in popup was closed before finishing.');
      } else if (code === 'auth/unauthorized-domain') {
        setLoginError(
          'This domain is not authorized in Firebase Authentication. Add it under Authentication -> Settings -> Authorized domains.'
        );
      } else {
        setLoginError('Unable to sign in with Google. Please try again.');
      }
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    loggedSignInRef.current = null;
    await signOut(firebaseAuth).catch(() => undefined);
    setAuthenticated(false);
    setRole(null);
    setIsMaster(false);
    setUserEmail('');
    setUserName('');
    setAccessDeniedEmail('');
    setStoredAuthState(false, null);
    setEnquiries([]);
    setAccessUsers([]);
    setLoginLogs([]);
  }

  async function handleAddTeamMember(e: FormEvent) {
    e.preventDefault();
    setTeamError('');
    setTeamSuccess('');
    setTeamSaving(true);
    try {
      const saved = await upsertAccessUser({
        email: teamEmail,
        role: teamRole,
        addedBy: userEmail || MASTER_ADMIN_EMAIL,
      });
      setAccessUsers((prev) => {
        const filtered = prev.filter((u) => u.email !== saved.email);
        return [...filtered, saved].sort((a, b) => a.email.localeCompare(b.email));
      });
      setTeamEmail('');
      setTeamSuccess(`${saved.email} now has ${saved.role.toUpperCase()} access.`);
    } catch (err) {
      setTeamError(err instanceof Error ? err.message : 'Unable to save user access.');
    } finally {
      setTeamSaving(false);
    }
  }

  async function handleToggleTeamRole(member: AccessUserRecord, nextRole: UserRole) {
    setTeamError('');
    setTeamSuccess('');
    try {
      const updated = await upsertAccessUser({
        email: member.email,
        role: nextRole,
        addedBy: userEmail || MASTER_ADMIN_EMAIL,
      });
      setAccessUsers((prev) => prev.map((u) => (u.email === updated.email ? updated : u)));
      setTeamSuccess(`Updated ${updated.email} to ${nextRole.toUpperCase()}.`);
    } catch {
      setTeamError('Could not update role.');
    }
  }

  async function handleRemoveTeamMember(email: string) {
    setTeamError('');
    setTeamSuccess('');
    try {
      await removeAccessUser(email);
      setAccessUsers((prev) => prev.filter((u) => u.email !== email));
      setTeamSuccess(`Removed access for ${email}.`);
    } catch {
      setTeamError('Could not remove user access.');
    }
  }

  async function handleStatusChange(id: string, status: EnquiryStatus) {
    setSavingId(id);
    setActionError('');
    try {
      await updateFirestoreEnquiry(id, { status });
      setEnquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch {
      setActionError('Could not update enquiry status in Firestore.');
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
      await updateFirestoreEnquiry(id, { adminNotes: draft });
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, adminNotes: draft.trim() } : item))
      );
    } catch {
      setActionError('Could not save notes to Firestore.');
    } finally {
      setSavingId(null);
    }
  }

  async function handleDelete(id: string) {
    setSavingId(id);
    setActionError('');
    try {
      await deleteFirestoreEnquiry(id);
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      if (expandedId === id) setExpandedId(null);
    } catch {
      setActionError('Could not delete enquiry from Firestore.');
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
      const created = await createFirestoreEnquiry({
        name: newName,
        phone: newPhone,
        email: newEmail,
        service: newService,
        locality: newLocality,
        message: newMessage,
      });
      setEnquiries((prev) => [created, ...prev]);
      setNewName('');
      setNewPhone('');
      setNewEmail('');
      setNewLocality('');
      setNewMessage('');
      setShowAddForm(false);
    } catch {
      setActionError('Could not save walk-in enquiry to Firestore.');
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
                <h1 className="text-xl font-bold text-navy-dark">Admin & Staff Sign In</h1>
                <p className="text-sm text-slate-600">
                  Sign in with your authorized Google account
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {loginError && (
                <div
                  role="alert"
                  className="rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
                >
                  {loginError}
                </div>
              )}

              {accessDeniedEmail && (
                <div
                  role="alert"
                  className="space-y-2 rounded border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  <p className="font-bold">Access not granted for {accessDeniedEmail}</p>
                  <p>
                    Ask the Master Admin ({MASTER_ADMIN_EMAIL}) to add your Google email under{' '}
                    <strong>Team &amp; Access</strong>, or sign in with an authorized account.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => void handleGoogleLogin()}
                disabled={loggingIn}
                className="site-btn-primary w-full justify-center gap-3 disabled:opacity-60"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#FFFFFF"
                    d="M21.35 11.1h-9.17v2.98h5.24c-.23 1.48-1.69 4.35-5.24 4.35-3.15 0-5.73-2.61-5.73-5.83s2.58-5.83 5.73-5.83c1.8 0 3 .77 3.69 1.43l2.51-2.42C16.77 4.28 14.68 3.3 12.18 3.3 7.21 3.3 3.18 7.33 3.18 12.3s4.03 9 9 9c5.19 0 8.64-3.65 8.64-8.79 0-.59-.06-1.04-.14-1.41z"
                  />
                </svg>
                <span>
                  {loggingIn
                    ? 'Connecting to Google...'
                    : accessDeniedEmail
                    ? 'Try Another Google Account'
                    : 'Sign in with Google'}
                </span>
              </button>

              {accessDeniedEmail && (
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="site-btn-outline w-full"
                >
                  Sign Out
                </button>
              )}

              <p className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600">
                Master Admin (<span className="font-semibold text-navy-dark">{MASTER_ADMIN_EMAIL}</span>)
                can manage enquiries, receipts, certificates, and grant Admin or Staff access to other
                team members.
              </p>
            </div>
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
              VR AC Technicians ·{' '}
              {isMaster ? 'Master Admin' : role === 'admin' ? 'Admin Portal' : 'Staff Portal'}
            </p>
            <h1 className="mt-0.5 text-2xl font-bold text-navy-dark">
              {role === 'staff'
                ? staffTab === 'repairs'
                  ? 'Workshop AC Repair Tracker'
                  : staffTab === 'amc'
                  ? 'AMC Management System'
                  : 'Staff Receipt Generator'
                : adminTab === 'repairs'
                ? 'Workshop AC Repair Tracker'
                : adminTab === 'amc'
                ? 'AMC Management System'
                : adminTab === 'receipt'
                ? 'Service Receipt Generator'
                : adminTab === 'certificate'
                ? 'Experience Certificate Generator'
                : adminTab === 'team'
                ? 'Team Access & Login Logs'
                : 'Customer Enquiries Dashboard'}
            </h1>
            {userEmail && (
              <p className="mt-1 text-xs text-slate-500">
                Signed in as <span className="font-semibold text-navy-dark">{userName || userEmail}</span> ({userEmail})
              </p>
            )}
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

            {isMaster && adminTab === 'team' && (
              <button
                type="button"
                onClick={() => void loadTeamData()}
                className="site-btn-outline !min-h-[42px] !px-4 !text-sm"
              >
                <RefreshCw
                  className={`h-4 w-4 ${loadingTeam ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Refresh Team</span>
              </button>
            )}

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

        {/* Staff Workspace Tabs */}
        {role === 'staff' && (
          <div
            role="tablist"
            aria-label="Staff sections"
            className="no-print -mx-4 flex w-[calc(100%+2rem)] flex-wrap gap-1 border-y border-slate-300 bg-white px-4 pt-2 sm:mx-0 sm:w-full sm:border-t-0 sm:border-b"
          >
            <button
              type="button"
              role="tab"
              aria-selected={staffTab === 'receipt'}
              onClick={() => setStaffTab('receipt')}
              className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                staffTab === 'receipt'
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
              aria-selected={staffTab === 'repairs'}
              onClick={() => setStaffTab('repairs')}
              className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                staffTab === 'repairs'
                  ? 'border-navy-dark text-navy-dark'
                  : 'border-transparent text-slate-600 hover:text-navy-dark'
              }`}
            >
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>Repair Tracker</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={staffTab === 'amc'}
              onClick={() => setStaffTab('amc')}
              className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                staffTab === 'amc'
                  ? 'border-navy-dark text-navy-dark'
                  : 'border-transparent text-slate-600 hover:text-navy-dark'
              }`}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>AMC Management</span>
            </button>
          </div>
        )}

        {/* Admin Workspace Tabs */}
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
              aria-selected={adminTab === 'repairs'}
              onClick={() => setAdminTab('repairs')}
              className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                adminTab === 'repairs'
                  ? 'border-navy-dark text-navy-dark'
                  : 'border-transparent text-slate-600 hover:text-navy-dark'
              }`}
            >
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>Repair Tracker</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={adminTab === 'amc'}
              onClick={() => setAdminTab('amc')}
              className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                adminTab === 'amc'
                  ? 'border-navy-dark text-navy-dark'
                  : 'border-transparent text-slate-600 hover:text-navy-dark'
              }`}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>AMC Management</span>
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
            {isMaster && (
              <button
                type="button"
                role="tab"
                aria-selected={adminTab === 'team'}
                onClick={() => setAdminTab('team')}
                className={`vr-pill-sweep inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 py-2 text-sm font-bold [--btn-fill:var(--color-steel-soft)] ${
                  adminTab === 'team'
                    ? 'border-navy-dark text-navy-dark'
                    : 'border-transparent text-slate-600 hover:text-navy-dark'
                }`}
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Team &amp; Access ({accessUsers.length + 1})</span>
              </button>
            )}
          </div>
        )}

        {((role === 'staff' && staffTab === 'receipt') ||
          (role === 'admin' && adminTab === 'receipt')) && <ReceiptGeneratorClient />}

        {((role === 'staff' && staffTab === 'repairs') ||
          (role === 'admin' && adminTab === 'repairs')) && (
          <RepairTrackerManagerClient role={role} userEmail={userEmail} />
        )}

        {((role === 'staff' && staffTab === 'amc') ||
          (role === 'admin' && adminTab === 'amc')) && (
          <AmcManagerClient role={role} userEmail={userEmail} />
        )}

        {role === 'admin' && adminTab === 'certificate' && <CertificateGeneratorClient />}

        {isMaster && adminTab === 'team' && (
          <div className="space-y-6">
            {/* Add Admin or Staff Member */}
            <form
              onSubmit={handleAddTeamMember}
              className="-mx-4 w-[calc(100%+2rem)] space-y-4 border-y border-slate-200 bg-white p-5 sm:mx-0 sm:w-full sm:rounded sm:border sm:p-6"
            >
              <div>
                <h2 className="text-lg font-bold text-navy-dark">Add Admin or Staff Google Account</h2>
                <p className="text-sm text-slate-600">
                  Admins can view Enquiries, Receipts, and Certificates. Staff can access the Receipt Generator only.
                </p>
              </div>

              {teamError && (
                <div
                  role="alert"
                  className="rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
                >
                  {teamError}
                </div>
              )}
              {teamSuccess && (
                <div
                  role="status"
                  className="rounded border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
                >
                  {teamSuccess}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-12 sm:items-end">
                <div className="sm:col-span-6">
                  <label htmlFor="team-email" className="mb-1 block text-sm font-semibold text-navy-dark">
                    Google Email Address
                  </label>
                  <input
                    id="team-email"
                    type="email"
                    required
                    placeholder="e.g. technician@gmail.com"
                    value={teamEmail}
                    onChange={(e) => setTeamEmail(e.target.value)}
                    className="site-input !min-h-[44px]"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="team-role" className="mb-1 block text-sm font-semibold text-navy-dark">
                    Role
                  </label>
                  <select
                    id="team-role"
                    value={teamRole}
                    onChange={(e) => setTeamRole(e.target.value as UserRole)}
                    className="site-input !min-h-[44px]"
                  >
                    <option value="staff">Staff (Receipts Only)</option>
                    <option value="admin">Admin (Full Access)</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    disabled={teamSaving}
                    className="site-btn-primary !min-h-[44px] w-full disabled:opacity-60"
                  >
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{teamSaving ? 'Saving...' : 'Grant Access'}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Authorized Users List */}
            <div className="-mx-4 w-[calc(100%+2rem)] divide-y divide-slate-200 overflow-hidden border-y border-slate-200 bg-white sm:mx-0 sm:w-full sm:rounded sm:border">
              <div className="bg-slate-50 px-5 py-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy-dark">
                  Authorized Team Members
                </h3>
              </div>

              <div className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-bold text-navy-dark">{MASTER_ADMIN_EMAIL}</p>
                  <p className="text-xs text-slate-500">Permanent Master Admin (cannot be removed)</p>
                </div>
                <span className="inline-flex w-fit items-center rounded border border-navy-dark bg-navy-dark px-3 py-1 text-xs font-bold uppercase text-white">
                  Master Admin
                </span>
              </div>

              {accessUsers.map((member) => (
                <div
                  key={member.email}
                  className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-navy-dark">{member.email}</p>
                    <p className="text-xs text-slate-500">
                      Added by {member.addedBy}
                      {member.updatedAt ? ` · Updated ${formatEnquiryDate(member.updatedAt)}` : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Role for ${member.email}`}
                      value={member.role}
                      onChange={(e) => void handleToggleTeamRole(member, e.target.value as UserRole)}
                      className="site-input !min-h-[38px] !w-auto !py-1 !text-sm"
                    >
                      <option value="staff">Staff</option>
                      <option value="admin">Admin</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => void handleRemoveTeamMember(member.email)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-red-300 bg-white px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Google Sign-In Logs */}
            <div className="-mx-4 w-[calc(100%+2rem)] divide-y divide-slate-200 overflow-hidden border-y border-slate-200 bg-white sm:mx-0 sm:w-full sm:rounded sm:border">
              <div className="bg-slate-50 px-5 py-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy-dark">
                  Recent Google Logins ({loginLogs.length})
                </h3>
              </div>
              {loginLogs.length === 0 ? (
                <p className="px-5 py-6 text-sm text-slate-600">No login records yet.</p>
              ) : (
                loginLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex flex-col justify-between gap-1 px-5 py-3 text-sm sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="font-semibold text-navy-dark">{log.name || log.email}</span>
                      <span className="ml-2 text-xs text-slate-500">{log.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded border border-slate-200 bg-ice-bg px-2 py-0.5 text-xs font-bold uppercase text-navy-dark">
                        {log.role}
                      </span>
                      <span className="text-xs text-slate-500">
                        {formatEnquiryDate(log.loggedInAt)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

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
                <option value="AMC Booking / Enquiry">AMC Booking / Enquiry</option>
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
