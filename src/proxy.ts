import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export default async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const currentPath = decodeURIComponent(path);
  const url = new URL(request.url);

  // Call your API route
  const res = await fetch(`${url.origin}/api/auth/check-session`, {
    headers: request.headers, // pass cookies/auth headers
  });
  const json = await res.json();
  
  if (json.ok) {
    const user = json.data.user;
    console.log(user);
    
    if(user.selectedDocumentType){
      if(user.selectedDocumentType==="tucmc" && currentPath !== "/tucmc")return NextResponse.redirect(new URL("/tucmc", request.url));
      else if(user.selectedDocumentType!=="tucmc" && currentPath !== decodeURIComponent(`/account/${user.selectedDocumentType}/${user.selectedDocumentId}`)) return NextResponse.redirect(new URL(`/account/${user.selectedDocumentType}/${user.selectedDocumentId}`, request.url));
    }
    else if(currentPath !== "/register") return NextResponse.redirect(new URL("/register", request.url));
    return NextResponse.next();
  }
  if(currentPath !== "/") return NextResponse.redirect(new URL("/", request.url));
  return NextResponse.next();
}

export const config = {
 matcher: [
    "/account/:path*",
    "/register",
    "/",
    "/tucmc",
  ],
}