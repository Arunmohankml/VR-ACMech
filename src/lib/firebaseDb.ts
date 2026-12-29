import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import type { UserRole } from './adminAuth';
import type { EnquiryRecord, EnquiryStatus } from './enquiryStore';
import { firestoreDb, MASTER_ADMIN_EMAIL } from './firebaseClient';

export interface CreateEnquiryInput {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  locality?: string;
  message?: string;
}

export interface AccessUserRecord {
  email: string;
  role: UserRole;
  addedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginLogRecord {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  loggedInAt: string;
}

export interface ResolvedAccess {
  authorized: boolean;
  role: UserRole | null;
  isMaster: boolean;
}

export async function resolveUserAccess(email: string | null | undefined): Promise<ResolvedAccess> {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanEmail) {
    return { authorized: false, role: null, isMaster: false };
  }
  if (cleanEmail === MASTER_ADMIN_EMAIL) {
    return { authorized: true, role: 'admin', isMaster: true };
  }

  const snap = await getDoc(doc(firestoreDb, 'access_users', cleanEmail));
  if (!snap.exists()) {
    return { authorized: false, role: null, isMaster: false };
  }
  const data = snap.data() as Partial<AccessUserRecord>;
  const role: UserRole | null =
    data.role === 'admin' || data.role === 'staff' ? data.role : null;

  return {
    authorized: role !== null,
    role,
    isMaster: false,
  };
}

export async function listAccessUsers(): Promise<AccessUserRecord[]> {
  const snap = await getDocs(collection(firestoreDb, 'access_users'));
  const users = snap.docs.map((d) => {
    const data = d.data() as Partial<AccessUserRecord>;
    return {
      email: (data.email || d.id).toLowerCase(),
      role: (data.role === 'admin' ? 'admin' : 'staff') as UserRole,
      addedBy: data.addedBy || MASTER_ADMIN_EMAIL,
      createdAt: data.createdAt || '',
      updatedAt: data.updatedAt || '',
    };
  });
  return users.sort((a, b) => a.email.localeCompare(b.email));
}

export async function upsertAccessUser(input: {
  email: string;
  role: UserRole;
  addedBy: string;
}): Promise<AccessUserRecord> {
  const cleanEmail = input.email.trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    throw new Error('Please enter a valid Google email address.');
  }
  if (cleanEmail === MASTER_ADMIN_EMAIL) {
    throw new Error('Master email already has permanent Admin access.');
  }
  const now = new Date().toISOString();
  const ref = doc(firestoreDb, 'access_users', cleanEmail);
  const existing = await getDoc(ref);
  const createdAt = existing.exists()
    ? ((existing.data() as Partial<AccessUserRecord>).createdAt || now)
    : now;

  const record: AccessUserRecord = {
    email: cleanEmail,
    role: input.role === 'admin' ? 'admin' : 'staff',
    addedBy: input.addedBy.trim().toLowerCase() || MASTER_ADMIN_EMAIL,
    createdAt,
    updatedAt: now,
  };
  await setDoc(ref, record);
  return record;
}

export async function removeAccessUser(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || cleanEmail === MASTER_ADMIN_EMAIL) {
    throw new Error('Cannot remove the master admin account.');
  }
  await deleteDoc(doc(firestoreDb, 'access_users', cleanEmail));
}

export async function recordLoginLog(input: {
  email: string;
  name: string;
  role: UserRole;
}): Promise<void> {
  const cleanEmail = input.email.trim().toLowerCase();
  if (!cleanEmail) return;
  await addDoc(collection(firestoreDb, 'login_logs'), {
    email: cleanEmail,
    displayName: input.name.trim().slice(0, 120),
    role: input.role,
    loggedInAt: new Date().toISOString(),
  });
}

export async function listLoginLogs(maxRows = 25): Promise<LoginLogRecord[]> {
  const q = query(
    collection(firestoreDb, 'login_logs'),
    orderBy('loggedInAt', 'desc'),
    limit(maxRows)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data() as Partial<LoginLogRecord> & { displayName?: string };
    return {
      id: d.id,
      email: data.email || '',
      name: data.displayName || data.name || '',
      role: (data.role === 'admin' ? 'admin' : 'staff') as UserRole,
      loggedInAt: data.loggedInAt || '',
    };
  });
}

export async function createFirestoreEnquiry(input: CreateEnquiryInput): Promise<EnquiryRecord> {
  const now = new Date().toISOString();
  const baseRecord = {
    name: input.name.trim().slice(0, 120),
    phone: input.phone.trim().slice(0, 40),
    email: (input.email || '').trim().slice(0, 160),
    service: (input.service || 'General AC Enquiry').trim().slice(0, 120),
    locality: (input.locality || '').trim().slice(0, 160),
    message: (input.message || '').trim().slice(0, 2000),
    status: 'New' as EnquiryStatus,
    adminNotes: '',
    createdAt: now,
  };
  const docRef = await addDoc(collection(firestoreDb, 'enquiries'), {
    ...baseRecord,
    updatedAt: now,
  });
  return {
    id: docRef.id,
    ...baseRecord,
  };
}

export async function listFirestoreEnquiries(): Promise<EnquiryRecord[]> {
  const q = query(collection(firestoreDb, 'enquiries'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data() as Partial<EnquiryRecord>;
    return {
      id: d.id,
      name: data.name || '',
      phone: data.phone || '',
      email: data.email || '',
      service: data.service || 'General AC Enquiry',
      locality: data.locality || '',
      message: data.message || '',
      status:
        data.status === 'In Progress' || data.status === 'Completed' ? data.status : 'New',
      adminNotes: data.adminNotes || '',
      createdAt: data.createdAt || '',
    };
  });
}

export async function updateFirestoreEnquiry(
  id: string,
  patch: { status?: EnquiryStatus; adminNotes?: string }
): Promise<string> {
  const updatedAt = new Date().toISOString();
  const updates: Record<string, string> = { updatedAt };
  if (patch.status) {
    updates.status = patch.status;
  }
  if (typeof patch.adminNotes === 'string') {
    updates.adminNotes = patch.adminNotes.trim().slice(0, 2000);
  }
  await updateDoc(doc(firestoreDb, 'enquiries', id), updates);
  return updatedAt;
}

export async function deleteFirestoreEnquiry(id: string): Promise<void> {
  await deleteDoc(doc(firestoreDb, 'enquiries', id));
}

export type RepairStatus =
  | 'Received'
  | 'Diagnosing'
  | 'Parts Ordered'
  | 'Repairing'
  | 'Ready for Pickup'
  | 'Delivered';

export const REPAIR_STATUSES: RepairStatus[] = [
  'Received',
  'Diagnosing',
  'Parts Ordered',
  'Repairing',
  'Ready for Pickup',
  'Delivered',
];

export interface RepairUpdateEntry {
  id: string;
  status: RepairStatus;
  note: string;
  amount: string;
  updatedBy: string;
  createdAt: string;
}

export interface RepairRecord {
  trackingId: string;
  customerName: string;
  customerPhone: string;
  acDetails: string;
  currentStatus: RepairStatus;
  estimatedCost: string;
  updates: RepairUpdateEntry[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export function generateRepairTrackingId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `VR-REP-${num}`;
}

export async function createFirestoreRepair(input: {
  trackingId?: string;
  customerName: string;
  customerPhone: string;
  acDetails: string;
  initialNote?: string;
  estimatedCost?: string;
  createdBy: string;
}): Promise<RepairRecord> {
  const trackingId = (input.trackingId || generateRepairTrackingId()).trim().toUpperCase();
  const now = new Date().toISOString();
  const initialNote =
    (input.initialNote || '').trim() || 'AC unit received at VR AC Technicians workshop.';

  const record: RepairRecord = {
    trackingId,
    customerName: input.customerName.trim().slice(0, 120),
    customerPhone: input.customerPhone.trim().slice(0, 40),
    acDetails: input.acDetails.trim().slice(0, 240),
    currentStatus: 'Received',
    estimatedCost: (input.estimatedCost || '').trim().slice(0, 40),
    updates: [
      {
        id: `${Date.now()}`,
        status: 'Received',
        note: initialNote.slice(0, 1000),
        amount: '',
        updatedBy: input.createdBy.trim().slice(0, 160) || 'Staff',
        createdAt: now,
      },
    ],
    createdBy: input.createdBy.trim().slice(0, 160) || 'Staff',
    createdAt: now,
    updatedAt: now,
  };

  await setDoc(doc(firestoreDb, 'repairs', trackingId), record);
  return record;
}

export async function getFirestoreRepairById(trackingId: string): Promise<RepairRecord | null> {
  const cleanId = trackingId.trim().toUpperCase();
  if (!cleanId) return null;
  const snap = await getDoc(doc(firestoreDb, 'repairs', cleanId));
  if (!snap.exists()) return null;
  const data = snap.data() as Partial<RepairRecord>;
  return {
    trackingId: data.trackingId || snap.id,
    customerName: data.customerName || '',
    customerPhone: data.customerPhone || '',
    acDetails: data.acDetails || '',
    currentStatus: REPAIR_STATUSES.includes(data.currentStatus as RepairStatus)
      ? (data.currentStatus as RepairStatus)
      : 'Received',
    estimatedCost: data.estimatedCost || '',
    updates: Array.isArray(data.updates) ? data.updates : [],
    createdBy: data.createdBy || '',
    createdAt: data.createdAt || '',
    updatedAt: data.updatedAt || '',
  };
}

export async function listFirestoreRepairs(): Promise<RepairRecord[]> {
  const q = query(collection(firestoreDb, 'repairs'), orderBy('updatedAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data() as Partial<RepairRecord>;
    return {
      trackingId: data.trackingId || d.id,
      customerName: data.customerName || '',
      customerPhone: data.customerPhone || '',
      acDetails: data.acDetails || '',
      currentStatus: REPAIR_STATUSES.includes(data.currentStatus as RepairStatus)
        ? (data.currentStatus as RepairStatus)
        : 'Received',
      estimatedCost: data.estimatedCost || '',
      updates: Array.isArray(data.updates) ? data.updates : [],
      createdBy: data.createdBy || '',
      createdAt: data.createdAt || '',
      updatedAt: data.updatedAt || '',
    };
  });
}

export async function addFirestoreRepairUpdate(
  trackingId: string,
  input: {
    status: RepairStatus;
    note: string;
    amount?: string;
    estimatedCost?: string;
    updatedBy: string;
  }
): Promise<RepairRecord> {
  const cleanId = trackingId.trim().toUpperCase();
  const ref = doc(firestoreDb, 'repairs', cleanId);
  const existing = await getFirestoreRepairById(cleanId);
  if (!existing) {
    throw new Error('Repair job not found.');
  }

  const now = new Date().toISOString();
  const entry: RepairUpdateEntry = {
    id: `${Date.now()}`,
    status: input.status,
    note: input.note.trim().slice(0, 1000) || `Status updated to ${input.status}.`,
    amount: (input.amount || '').trim().slice(0, 40),
    updatedBy: input.updatedBy.trim().slice(0, 160) || 'Staff',
    createdAt: now,
  };

  const nextUpdates = [entry, ...existing.updates].slice(0, 50);
  const nextEstimatedCost =
    typeof input.estimatedCost === 'string'
      ? input.estimatedCost.trim().slice(0, 40)
      : existing.estimatedCost;

  await updateDoc(ref, {
    currentStatus: input.status,
    estimatedCost: nextEstimatedCost,
    updates: nextUpdates,
    updatedAt: now,
  });

  return {
    ...existing,
    currentStatus: input.status,
    estimatedCost: nextEstimatedCost,
    updates: nextUpdates,
    updatedAt: now,
  };
}

export async function deleteFirestoreRepair(trackingId: string): Promise<void> {
  await deleteDoc(doc(firestoreDb, 'repairs', trackingId.trim().toUpperCase()));
}

export interface AmcServiceEntry {
  id: string;
  date: string;
  title: string;
  status: 'Completed' | 'Pending';
}

export interface AmcComplaintEntry {
  id: string;
  date: string;
  issue: string;
  resolution: string;
}

export interface AmcRecord {
  amcId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  acBrand: string;
  acSerialNumber: string;
  acCapacity: string;
  acType: string;
  packageName: string;
  amountPaid: string;
  startDate: string;
  expiryDate: string;
  totalServices: number;
  maxComplaints: number;
  services: AmcServiceEntry[];
  complaints: AmcComplaintEntry[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export function makeNextAmcId(existing: AmcRecord[]): string {
  let maxNum = 0;
  for (const item of existing) {
    const match = item.amcId.match(/(\d+)$/);
    if (match) {
      const n = Number.parseInt(match[1], 10);
      if (Number.isFinite(n) && n > maxNum) maxNum = n;
    }
  }
  return `VR-AMC-${String(maxNum + 1).padStart(4, '0')}`;
}

export async function listFirestoreAmcs(): Promise<AmcRecord[]> {
  const q = query(collection(firestoreDb, 'amc_records'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data() as Partial<AmcRecord>;
    return {
      amcId: data.amcId || d.id,
      customerName: data.customerName || '',
      customerPhone: data.customerPhone || '',
      address: data.address || '',
      acBrand: data.acBrand || '',
      acSerialNumber: data.acSerialNumber || '',
      acCapacity: data.acCapacity || '',
      acType: data.acType || 'Split AC',
      packageName: data.packageName || 'Standard AMC',
      amountPaid: data.amountPaid || 'Rs. 2,499',
      startDate: data.startDate || '',
      expiryDate: data.expiryDate || '',
      totalServices: typeof data.totalServices === 'number' ? data.totalServices : 3,
      maxComplaints: typeof data.maxComplaints === 'number' ? data.maxComplaints : 6,
      services: Array.isArray(data.services) ? data.services : [],
      complaints: Array.isArray(data.complaints) ? data.complaints : [],
      createdBy: data.createdBy || '',
      createdAt: data.createdAt || '',
      updatedAt: data.updatedAt || '',
    };
  });
}

export async function createFirestoreAmc(input: {
  amcId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  acBrand: string;
  acSerialNumber: string;
  acCapacity: string;
  acType: string;
  packageName: string;
  amountPaid: string;
  startDate: string;
  expiryDate: string;
  totalServices: number;
  maxComplaints: number;
  createdBy: string;
}): Promise<AmcRecord> {
  const amcId = input.amcId.trim().toUpperCase();
  const now = new Date().toISOString();
  const record: AmcRecord = {
    amcId,
    customerName: input.customerName.trim().slice(0, 120),
    customerPhone: input.customerPhone.trim().slice(0, 40),
    address: input.address.trim().slice(0, 300),
    acBrand: input.acBrand.trim().slice(0, 80),
    acSerialNumber: input.acSerialNumber.trim().slice(0, 80),
    acCapacity: input.acCapacity.trim().slice(0, 40),
    acType: input.acType.trim().slice(0, 60),
    packageName: input.packageName.trim().slice(0, 80),
    amountPaid: input.amountPaid.trim().slice(0, 40),
    startDate: input.startDate.trim().slice(0, 40),
    expiryDate: input.expiryDate.trim().slice(0, 40),
    totalServices: Math.max(1, Math.min(24, Math.round(input.totalServices))),
    maxComplaints: Math.max(0, Math.min(50, Math.round(input.maxComplaints))),
    services: [],
    complaints: [],
    createdBy: input.createdBy.trim().slice(0, 160) || 'Admin',
    createdAt: now,
    updatedAt: now,
  };
  await setDoc(doc(firestoreDb, 'amc_records', amcId), record);
  return record;
}

export async function updateFirestoreAmc(
  amcId: string,
  patch: Partial<
    Pick<
      AmcRecord,
      | 'packageName'
      | 'amountPaid'
      | 'startDate'
      | 'expiryDate'
      | 'totalServices'
      | 'maxComplaints'
      | 'services'
      | 'complaints'
    >
  >
): Promise<string> {
  const cleanId = amcId.trim().toUpperCase();
  const updatedAt = new Date().toISOString();
  await updateDoc(doc(firestoreDb, 'amc_records', cleanId), {
    ...patch,
    updatedAt,
  });
  return updatedAt;
}

export async function deleteFirestoreAmc(amcId: string): Promise<void> {
  await deleteDoc(doc(firestoreDb, 'amc_records', amcId.trim().toUpperCase()));
}
