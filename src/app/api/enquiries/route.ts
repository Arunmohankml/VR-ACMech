import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '../../../lib/adminAuth';
import { createEnquiry, readEnquiries } from '../../../lib/enquiryStore';

export async function GET() {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const enquiries = await readEnquiries();
  return NextResponse.json({ enquiries });
}

export async function POST(req: NextRequest) {
  let body: {
    name?: string;
    phone?: string;
    email?: string;
    service?: string;
    locality?: string;
    message?: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';

  if (!name) {
    return NextResponse.json({ error: 'Name is required.' }, { status: 400 });
  }
  if (!phone || phone.replace(/\s+/g, '').length < 8) {
    return NextResponse.json({ error: 'A valid phone number is required.' }, { status: 400 });
  }

  const record = await createEnquiry({
    name,
    phone,
    email: typeof body.email === 'string' ? body.email : '',
    service: typeof body.service === 'string' ? body.service : '',
    locality: typeof body.locality === 'string' ? body.locality : '',
    message: typeof body.message === 'string' ? body.message : '',
  });

  return NextResponse.json({ enquiry: record }, { status: 201 });
}
