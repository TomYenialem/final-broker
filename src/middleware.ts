import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Note: Server-side middleware cannot access localStorage where auth state is stored.
// Route protection is handled client-side using the ProtectedRoute component.
// This middleware is kept minimal to avoid false redirects.

export function middleware(request: NextRequest) {
  // Allow all requests to pass through
  // Client-side components will handle authentication checks
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|public).*)",
  ],
};

















