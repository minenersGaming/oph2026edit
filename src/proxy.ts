import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { protectedRoutes } from "./constant/protectedRoutes";


export default async function proxy(req: NextRequest) {
    const path = req.nextUrl.pathname;
    const isProtectedRoute = protectedRoutes.includes(path)
    const session = await auth();   

    if (isProtectedRoute && !session?.user) {
        return NextResponse.redirect(new URL('/', req.url));
    }

    return NextResponse.next();
}