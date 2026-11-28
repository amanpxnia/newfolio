import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_TTL_MS, createSession, passwordMatches } from "@/lib/session";

// Best-effort brute-force throttle: 5 failed attempts per IP per 15 minutes.
const attempts = new Map<string, { n: number; until: number }>();

export async function POST(req: Request) {
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Admin isn't configured. Set ADMIN_PASSWORD in the server environment." }, { status: 503 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const a = attempts.get(ip);
  if (a && a.n >= 5 && a.until > Date.now()) {
    return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });
  }
  let password = "";
  try { password = String((await req.json()).password ?? ""); } catch {}
  if (!(await passwordMatches(password))) {
    const cur = a && a.until > Date.now() ? a : { n: 0, until: Date.now() + 15 * 60 * 1000 };
    attempts.set(ip, { n: cur.n + 1, until: cur.until });
    return NextResponse.json({ error: "Wrong password." }, { status: 401 });
  }
  attempts.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });
  return res;
}
