import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '../../../../lib/adminAuth';

export async function GET() {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    return NextResponse.json({ authenticated: false });
  }
  return NextResponse.json({ authenticated: true, username: session.u });
}
