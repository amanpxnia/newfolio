import { NextResponse } from "next/server";
import { draftMode } from "next/headers";
import { canEdit, readJson, unauthorized } from "@/lib/admin-auth";
import { storeDel, storeSet } from "@/lib/store";
import { draftKey } from "@/lib/content";
import { defaults, isCollection } from "@/content/registry";

// Live preview drafts. PUT stores the editor's unsaved value and turns on draft mode for this
// browser only; the site then renders the draft for this admin. DELETE throws the draft away.
type Ctx = { params: Promise<{ key: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await canEdit())) return unauthorized();
  const { key } = await params;
  if (!isCollection(key)) return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  const body = await readJson(req);
  if (!body.ok) return body.res;
  const value = (body.data as { value?: unknown })?.value;
  const want = Array.isArray(defaults[key]) ? "array" : "object";
  const got = Array.isArray(value) ? "array" : typeof value === "object" && value !== null ? "object" : typeof value;
  if (want !== got) return NextResponse.json({ error: `Expected ${want}.` }, { status: 400 });
  await storeSet(draftKey(key), value);
  (await draftMode()).enable();
  return NextResponse.json({ ok: true });
}

export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await canEdit())) return unauthorized();
  const { key } = await params;
  if (!isCollection(key)) return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  await storeDel(draftKey(key));
  return NextResponse.json({ ok: true });
}
