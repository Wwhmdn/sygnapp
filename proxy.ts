import { getSessionCookie } from "better-auth/cookies";
import { type NextRequest, NextResponse } from "next/server";

// Niveau 1 : vérifie seulement la présence du cookie.
// La vraie protection est dans les pages et les Server Actions.
export function proxy(request: NextRequest) {
  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL("/LogIn", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/Account/:path*", "/Admin/:path*"] };