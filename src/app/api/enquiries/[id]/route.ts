import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '../../../../lib/adminAuth';
import { deleteEnquiry, updateEnquiry, type EnquiryStatus } from '../../../../lib/enquiryStore';

const ALLOWED_STATUSES: EnquiryStatus[] = ['New', 'In Progress', 'Completed'];

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  let body: { status?: string; adminNotes?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const patch: { status?: EnquiryStatus; adminNotes?: string } = {};
  if (typeof body.status === 'string') {
    if (!ALLOWED_STATUSES.includes(body.status as EnquiryStatus)) {
      return NextResponse.json({ error: 'Invalid status value.' }, { status: 400 });
    }
    patch.status = body.status as EnquiryStatus;
  }
  if (typeof body.adminNotes === 'string') {
    patch.adminNotes = body.adminNotes;
  }

  const updated = await updateEnquiry(id, patch);
  if (!updated) {
    return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
  }

  return NextResponse.json({ enquiry: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteEnquiry(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
