import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL('/home', request.url))
}
 
export const config = {
  matcher: '/about/:path*', //ถ้าอยู่ในpathนี้จะใช้function proxy
}

/*
import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";

const protectedRoutes = ['/register','/edit', '/account'];
const publicRoutes = [''];

export default async function proxy(req: NextRequest) {
    const path = req.nextUrl.pathname;
    const isProtectedRoute = protectedRoutes.includes(path)
    const isPublicRoute = publicRoutes.includes(path)
    const session = await auth();



    if (isProtectedRoute && !session?.user) {
        return NextResponse.redirect(new URL('/', req.url));
    }

    return NextResponse.next();
}
*/
