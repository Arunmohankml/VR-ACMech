import { NextResponse } from 'next/server';
import { getAuthenticatedSession } from '../../../../lib/adminAuth';

export async function GET() {
  const session = await getAuthenticatedSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, role: null });
  }
  return NextResponse.json({
    authenticated: true,
    username: session.u,
    role: session.role,
  });
}
