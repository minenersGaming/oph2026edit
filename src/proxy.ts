import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { auth } from "@/lib/auth";
 
export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });
   if (!session) {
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
/**
 * import { auth } from "@/lib/auth";
 
 export async function GET(req: Request) {
   const session = await auth.api.getSession({
     headers: req.headers,
   });
 
   if (!session) {
     return new Response("Unauthorized", { status: 401 });
   }
 
   return new Response("OK", { status: 200 });
 } 

 import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export default async function middleware(request: NextRequest) {
  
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
 */