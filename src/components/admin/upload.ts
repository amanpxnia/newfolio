// Client-side image prep + upload for the blog editor.
// Large photos are resized to 2000px wide and re-encoded as WebP before upload,
// which keeps them under the 4MB function limit and fast on the CDN.

export type UploadedImage = { url: string; w?: number; h?: number };

const MAX_W = 2000;
const MAX_BYTES = 4 * 1024 * 1024;

async function prepare(file: File): Promise<{ file: File; w?: number; h?: number }> {
  if (file.type === "image/gif") return { file }; // keep animation
  let bmp: ImageBitmap;
  try {
    bmp = await createImageBitmap(file);
  } catch {
    return { file };
  }
  const { width, height } = bmp;
  if (width <= MAX_W && file.size <= 1.5 * 1024 * 1024) {
    bmp.close();
    return { file, w: width, h: height };
  }
  const scale = Math.min(1, MAX_W / width);
  const w = Math.round(width * scale), h = Math.round(height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.86));
  if (!blob) return { file, w: width, h: height };
  const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
  return { file: new File([blob], name, { type: "image/webp" }), w, h };
}

export async function uploadImage(file: File): Promise<UploadedImage> {
  if (!file.type.startsWith("image/")) throw new Error("That isn't an image.");
  const p = await prepare(file);
  if (p.file.size > MAX_BYTES) throw new Error("That image is still over 4MB after compressing. Try a smaller one.");
  const fd = new FormData();
  fd.append("file", p.file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  if (res.status === 401) {
    window.location.href = "/admin/login";
    throw new Error("Signed out.");
  }
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error || "Upload failed.");
  return { url: data.url, w: p.w, h: p.h };
}

/** Reads natural size for an image already on the web (pasted URL). */
export function measure(url: string): Promise<{ w?: number; h?: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => resolve({});
    img.src = url;
  });
}
