import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_AUTH_DISABLED, SESSION_COOKIE, verifySession } from "@/lib/session";

// Locks /admin and /api/admin behind a signed session cookie (login routes excepted).
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (ADMIN_AUTH_DISABLED || pathname === "/admin/login" || pathname === "/api/admin/login") return NextResponse.next();
  const ok = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
  if (ok) return NextResponse.next();
  if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"] };
