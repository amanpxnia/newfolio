import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { put } from "@vercel/blob";

// Image uploads for blog posts.
// Deployed: Vercel Blob (BLOB_READ_WRITE_TOKEN), served from Vercel's global CDN.
// Local dev without a token: files go to public/uploads/ (git-ignored).

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // Vercel functions accept ~4.5MB request bodies.
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

export const mediaMode = () => (process.env.BLOB_READ_WRITE_TOKEN ? "vercel-blob" : process.env.NODE_ENV === "production" ? "none" : "local-file");

export type Uploaded = { url: string };

export async function saveImage(file: File): Promise<Uploaded> {
  const ext = TYPES[file.type];
  if (!ext) throw new UploadError("Use a JPG, PNG, WebP, AVIF or GIF image.", 415);
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadError("That image is over 4MB.", 413);

  const stem = (file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "image").slice(0, 40);
  const name = `blog/${stem}.${ext}`;

  const mode = mediaMode();
  if (mode === "vercel-blob") {
    // Random suffix keeps every URL unique, so the CDN can cache it for a year.
    const blob = await put(name, file, { access: "public", addRandomSuffix: true, contentType: file.type, cacheControlMaxAge: 60 * 60 * 24 * 365 });
    return { url: blob.url };
  }
  if (mode === "none") throw new UploadError("Image hosting isn't connected. Add a Vercel Blob store to this project (it sets BLOB_READ_WRITE_TOKEN).", 503);

  const dir = path.join(process.cwd(), "public", "uploads", "blog");
  await fs.mkdir(dir, { recursive: true });
  const file_ = `${stem}-${Date.now().toString(36)}.${ext}`;
  await fs.writeFile(path.join(dir, file_), Buffer.from(await file.arrayBuffer()));
  return { url: `/uploads/blog/${file_}` };
}

export class UploadError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}
