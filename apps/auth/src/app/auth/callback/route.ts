import { NextResponse } from 'next/server';
import { validateRedirectUrl } from '@moderno/auth-helpers/security';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const safeNext = validateRedirectUrl(searchParams.get('next'), '/dashboard');

  if (code) {
    const destination = safeNext.startsWith('/')
      ? new URL(safeNext, origin)
      : new URL(safeNext);
    destination.searchParams.set('code', code);
    return NextResponse.redirect(destination.toString());
  }

  return NextResponse.redirect(`${origin}/?error=auth_callback_failed`);
}
