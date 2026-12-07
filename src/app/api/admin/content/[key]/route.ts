import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { storeDel, storeGet, storeSet } from "@/lib/store";
import { draftKey, overrideKey } from "@/lib/content";
import { defaults, deepMerge, isCollection } from "@/content/registry";
import { canEdit } from "@/lib/admin-auth";

// Middleware already guards /api/admin; this re-checks so the route is safe on its own.
async function authed() {
  return canEdit();
}

type Ctx = { params: Promise<{ key: string }> };

export async function GET(_: Request, { params }: Ctx) {
  if (!(await authed())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { key } = await params;
  if (!isCollection(key)) return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  const over = await storeGet<unknown>(overrideKey(key));
  return NextResponse.json({ key, value: deepMerge(defaults[key], over), edited: over !== null, defaults: defaults[key] });
}

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await authed())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { key } = await params;
  if (!isCollection(key)) return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  const raw = await req.text();
  if (raw.length > 2_000_000) return NextResponse.json({ error: "Too large." }, { status: 413 });
  let body: { value?: unknown };
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ error: "Invalid JSON." }, { status: 400 }); }
  const value = body.value;
  // Shape check: must match the default's top-level kind (array vs object).
  const want = Array.isArray(defaults[key]) ? "array" : "object";
  const got = Array.isArray(value) ? "array" : typeof value === "object" && value !== null ? "object" : typeof value;
  if (want !== got) return NextResponse.json({ error: `Expected ${want}.` }, { status: 400 });
  await storeSet(overrideKey(key), value);
  await storeDel(draftKey(key)); // saved: the preview draft is no longer needed
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}

export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await authed())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { key } = await params;
  if (!isCollection(key)) return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  await storeDel(overrideKey(key));
  await storeDel(draftKey(key));
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
