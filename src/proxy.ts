import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const PUBLIC_PAGE_PATHS = new Set(["/auth/login", "/auth/register"]);
const PUBLIC_API_PREFIXES = ["/api/auth", "/api/health"];

function isStaticPath(pathname: string): boolean {
  return (
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    /\.(?:png|jpg|jpeg|webp|avif|svg|ico|gif|woff|woff2|ttf|css|js|map)$/i.test(
      pathname
    )
  );
}

/**
 * Auth-first gate for MedLearn 2.0 (Next.js 16 Proxy convention).
 * - Public landing page (`/`) is accessible first so visitors see MedLearn 2.0 before signing in
 * - All app/learning routes redirect unauthenticated users to /auth/login?callbackUrl=<path>
 * - All protected /api/* routes return 401 JSON when unauthenticated
 * - Authenticated users visiting /auth/login or /auth/register go straight to /dashboard
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/" || isStaticPath(pathname)) {
    return NextResponse.next();
  }

  if (PUBLIC_API_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return NextResponse.next();
  }

  const session = await auth();
  const isAuthenticated = Boolean(session?.user?.id);

  // Redirect already signed-in users away from login / register pages
  if (PUBLIC_PAGE_PATHS.has(pathname)) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  // Block unauthenticated API calls with 401 JSON
  if (pathname.startsWith("/api/")) {
    if (!isAuthenticated) {
      return NextResponse.json(
        { error: "Authentication required. Please sign in to access MedLearn 2.0." },
        { status: 401, headers: { "Cache-Control": "private, no-store" } }
      );
    }
    return NextResponse.next();
  }

  // Redirect unauthenticated page visits straight to Login (preserving intended route)
  if (!isAuthenticated) {
    const loginUrl = new URL("/auth/login", request.url);
    if (pathname !== "/") {
      loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    }
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
