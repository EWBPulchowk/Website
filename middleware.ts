import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Only protect the exports API route
  if (request.nextUrl.pathname.startsWith('/api/exports')) {
    
    // 2. Get the Authorization header from the browser
    const basicAuth = request.headers.get('authorization');

    if (basicAuth) {
      const authValue = basicAuth.split(' ')[1];
      // Decode the base64 string (e.g., "admin:password")
      const [user, pwd] = atob(authValue).split(':');

      // 3. Check if the password matches Vercel's Environment Variable
      // (We ignore the username, you can type anything, just get the password right)
      if (pwd === process.env.ADMIN_PASSWORD) {
        return NextResponse.next(); // Password correct, let them in
      }
    }

    // 4. If no auth or wrong password, trigger the browser popup
    return new NextResponse('Authentication required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Secure Area"',
      },
    });
  }

  // Allow all other routes
  return NextResponse.next();
}

// Only run this middleware on the /api/exports route
export const config = {
  matcher: '/api/exports',
};