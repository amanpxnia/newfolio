import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_AUTH_DISABLED, SESSION_COOKIE, verifySession } from "@/lib/session";

// Middleware already guards /api/admin; routes re-check so each is safe on its own.

/** A real signed-in session. Used for previewing drafts on the public site (never bypassed). */
export async function isAdmin() {
  return verifySession((await cookies()).get(SESSION_COOKIE)?.value);
}

/** May this request use the admin API? Also true while ADMIN_AUTH_DISABLED is on. */
export async function canEdit() {
  return ADMIN_AUTH_DISABLED || isAdmin();
}

export const unauthorized = () => NextResponse.json({ error: "Not signed in." }, { status: 401 });

/** Reads a JSON body with a size cap. */
export async function readJson(req: Request, max = 2_000_000): Promise<{ ok: true; data: unknown } | { ok: false; res: NextResponse }> {
  const raw = await req.text();
  if (raw.length > max) return { ok: false, res: NextResponse.json({ error: "Too large." }, { status: 413 }) };
  try {
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return { ok: false, res: NextResponse.json({ error: "Invalid JSON." }, { status: 400 }) };
  }
}
