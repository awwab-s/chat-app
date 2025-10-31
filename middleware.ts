import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  // Protect chat routes
  if (pathname.startsWith("/chat")) {
    if (!token) {
      // Redirect to home if not authenticated
      const loginUrl = new URL("/", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Prevent authenticated users from visiting home
  if (token && (pathname === "/" || pathname.startsWith("/auth"))) {
    const chatUrl = new URL("/chat", request.url);
    return NextResponse.redirect(chatUrl);
  }

  // Otherwise, continue
  return NextResponse.next();
}

// Specify the paths to apply the middleware
export const config = {
  matcher: ["/", "/auth/:path*", "/chat/:path*"],
};