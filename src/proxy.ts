import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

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
 * Fast, zero-DB auth gate for MedLearn 2.0 (Next.js 16 Proxy convention).
 * Uses `getToken` (pure JWT verification, no Prisma/bcrypt import, zero DB round-trips)
 * so redirects and API checks complete in < 1ms on Vercel serverless.
 * Full session authorization (`auth()`) still runs inside protected API handlers and pages.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/" || isStaticPath(pathname)) {
    return NextResponse.next();
  }

  if (
    PUBLIC_API_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    )
  ) {
    return NextResponse.next();
  }

  const secret = process.env.AUTH_SECRET;
  let token = null;
  if (secret) {
    const isHttps =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";
    token = await getToken({
      req: request,
      secret,
      secureCookie: isHttps,
      salt: isHttps ? "__Secure-authjs.session-token" : "authjs.session-token",
    });
    // Fallback check when local/reverse-proxy cookie name differs from forwarded proto
    if (!token) {
      token = await getToken({
        req: request,
        secret,
        secureCookie: !isHttps,
        salt: !isHttps ? "__Secure-authjs.session-token" : "authjs.session-token",
      });
    }
  }

  const isAuthenticated = Boolean(token?.id || token?.sub);

  if (PUBLIC_PAGE_PATHS.has(pathname)) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    if (!isAuthenticated) {
      return NextResponse.json(
        { error: "Authentication required. Please sign in to access MedLearn 2.0." },
        { status: 401, headers: { "Cache-Control": "private, no-store" } }
      );
    }
    return NextResponse.next();
  }

  if (!isAuthenticated) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
