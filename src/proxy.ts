import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export default async function proxy(request: NextRequest) {
  
  const url = new URL(request.url);

  // Call your API route
  const res = await fetch(`${url.origin}/api/check-session`, {
    headers: request.headers, // pass cookies/auth headers
  });

  if (res.status === 401) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}
 
export const config = {
 matcher: [
    "/edit/:path*",
    "/account/:path*",
    "/register",
  ],
}