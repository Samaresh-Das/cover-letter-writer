import { NextResponse } from "next/server";

// # Cookie presence cannot establish authentication, and HttpOnly API cookies are
// # intentionally scoped away from page requests. AuthGuard handles routing while
// # Express verifies the session for every protected operation.
export function middleware(request) {
  const response = NextResponse.next();
  response.headers.set("x-next-pathname", request.nextUrl.pathname);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );
  response.headers.set("X-Frame-Options", "DENY");
  if (process.env.NODE_ENV === "production") {
    response.headers.set("Strict-Transport-Security", "max-age=31536000");
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
