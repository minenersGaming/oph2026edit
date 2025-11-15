import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";

const protectedRoutes = ['/register', '/edit', '/account'];
const publicRoutes = ['/'];

export default async function proxy(req: NextRequest) {
    const path = req.nextUrl.pathname;
    const isProtectedRoute = protectedRoutes.includes(path)
    const isPublicRoute = publicRoutes.includes(path)
    const session = await auth();



    if (isProtectedRoute && !session?.user) {
        return NextResponse.redirect(new URL('/', req.url));
    }
    // if (isPublicRoute && session?.user) {
    //     return NextResponse.redirect(new URL('/register', req.url));
    // }

    return NextResponse.next();
}