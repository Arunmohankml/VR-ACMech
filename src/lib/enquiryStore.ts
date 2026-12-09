import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export type EnquiryStatus = 'New' | 'In Progress' | 'Completed';

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  locality: string;
  message: string;
  status: EnquiryStatus;
  adminNotes: string;
  createdAt: string;
}

const DATA_DIR =
  process.env.VERCEL === '1' ? '/tmp' : path.join(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'vr-ac-enquiries.json');

async function ensureStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(ENQUIRIES_FILE);
  } catch {
    await fs.writeFile(ENQUIRIES_FILE, '[]', 'utf8');
  }
}

export async function readEnquiries(): Promise<EnquiryRecord[]> {
  await ensureStore();
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EnquiryRecord[]) : [];
  } catch {
    return [];
  }
}

async function writeEnquiries(items: EnquiryRecord[]): Promise<void> {
  await ensureStore();
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(items, null, 2), 'utf8');
}

export async function createEnquiry(input: {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  locality?: string;
  message?: string;
}): Promise<EnquiryRecord> {
  const items = await readEnquiries();
  const record: EnquiryRecord = {
    id: crypto.randomUUID(),
    name: input.name.trim().slice(0, 120),
    phone: input.phone.trim().slice(0, 32),
    email: (input.email || '').trim().slice(0, 160),
    service: (input.service || 'General Split AC Enquiry').trim().slice(0, 120),
    locality: (input.locality || '').trim().slice(0, 120),
    message: (input.message || '').trim().slice(0, 1000),
    status: 'New',
    adminNotes: '',
    createdAt: new Date().toISOString(),
  };
  items.unshift(record);
  await writeEnquiries(items);
  return record;
}

export async function updateEnquiry(
  id: string,
  patch: { status?: EnquiryStatus; adminNotes?: string }
): Promise<EnquiryRecord | null> {
  const items = await readEnquiries();
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  const existing = items[idx];
  const updated: EnquiryRecord = {
    ...existing,
    status: patch.status ?? existing.status,
    adminNotes:
      typeof patch.adminNotes === 'string'
        ? patch.adminNotes.trim().slice(0, 1000)
        : existing.adminNotes,
  };
  items[idx] = updated;
  await writeEnquiries(items);
  return updated;
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const items = await readEnquiries();
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) return false;
  await writeEnquiries(filtered);
  return true;
}
