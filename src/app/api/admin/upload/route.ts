import { NextResponse } from "next/server";
import { canEdit, unauthorized } from "@/lib/admin-auth";
import { MAX_UPLOAD_BYTES, saveImage, UploadError } from "@/lib/media";

// Image upload for the blog editor (multipart field "file"). Returns the CDN URL.
export async function POST(req: Request) {
  if (!(await canEdit())) return unauthorized();
  const len = Number(req.headers.get("content-length") || 0);
  if (len > MAX_UPLOAD_BYTES + 64 * 1024) return NextResponse.json({ error: "That image is over 4MB." }, { status: 413 });
  let file: FormDataEntryValue | null = null;
  try {
    file = (await req.formData()).get("file");
  } catch {
    return NextResponse.json({ error: "Upload a file." }, { status: 400 });
  }
  if (!(file instanceof File)) return NextResponse.json({ error: "Upload a file." }, { status: 400 });
  try {
    return NextResponse.json(await saveImage(file), { status: 201 });
  } catch (e) {
    if (e instanceof UploadError) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error("upload failed", e);
    return NextResponse.json({ error: "Upload failed. Try again." }, { status: 500 });
  }
}
