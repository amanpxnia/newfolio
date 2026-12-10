import "server-only";
import { revalidatePath } from "next/cache";
import { storeGet, storeSet } from "@/lib/store";
import { overrideKey } from "@/lib/content";
import { allPosts as defaultPosts, type Post, type PostBlock, type PostImage } from "@/content/posts";

// Blog posts are one collection ("blog") in the content store, so /admin's blog
// screens and the generic editor stay in sync. Until the first admin save the
// site uses the posts in src/content/posts.ts.

const KEY = overrideKey("blog");

export async function readPosts(): Promise<Post[]> {
  return (await storeGet<Post[]>(KEY)) ?? defaultPosts;
}

export async function writePosts(posts: Post[]) {
  await storeSet(KEY, posts);
  revalidatePath("/", "layout");
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// ───────────── Validation ─────────────
// Everything that arrives from the editor is checked here before it is stored.

type Result = { ok: true; post: Post } | { ok: false; error: string };

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const dim = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 && v < 20000 ? Math.round(v) : undefined);

/** CDN (https), local-dev (/uploads/…) or repo (/images/…) image URLs only. Blocks javascript:, data: and friends. */
function imageUrl(v: unknown): string | null {
  const u = str(v, 1000);
  if (!u) return null;
  if ((u.startsWith("/uploads/") || u.startsWith("/images/")) && !u.includes("..")) return u;
  try {
    return new URL(u).protocol === "https:" ? u : null;
  } catch {
    return null;
  }
}

function block(b: unknown): PostBlock | string {
  if (typeof b !== "object" || b === null) return "Each block must be an object.";
  const o = b as Record<string, unknown>;
  if ("img" in o) {
    const url = imageUrl(o.img);
    if (!url) return "An image block has no valid image.";
    const alt = str(o.alt, 300);
    if (!alt) return "Every image needs alt text (describe it for screen readers).";
    const out: PostBlock = { img: url, alt };
    const w = dim(o.width), h = dim(o.height), caption = str(o.caption, 300);
    if (w && h) Object.assign(out, { width: w, height: h });
    if (caption) Object.assign(out, { caption });
    return out;
  }
  if ("p" in o) return str(o.p, 10000) ? { p: str(o.p, 10000) } : "Empty paragraph.";
  if ("h" in o) return str(o.h, 200) ? { h: str(o.h, 200) } : "Empty heading.";
  if ("quote" in o) return str(o.quote, 1000) ? { quote: str(o.quote, 1000) } : "Empty quote.";
  if ("list" in o) {
    const items = Array.isArray(o.list) ? o.list.map((x) => str(x, 1000)).filter(Boolean).slice(0, 100) : [];
    return items.length ? { list: items } : "Empty list.";
  }
  return "Unknown block type.";
}

export function validatePost(input: unknown): Result {
  if (typeof input !== "object" || input === null) return { ok: false, error: "Missing post." };
  const o = input as Record<string, unknown>;
  const title = str(o.title, 200);
  if (!title) return { ok: false, error: "Add a title." };
  const slug = str(o.slug, 80) || slugify(title);
  if (!SLUG.test(slug)) return { ok: false, error: "The URL slug can only use lowercase letters, numbers and single dashes." };
  const category = str(o.category, 60);
  if (!category) return { ok: false, error: "Add a category." };
  const summary = str(o.summary, 400);
  if (!summary) return { ok: false, error: "Add a one-line summary." };
  const minsRaw = Number(o.mins);
  const mins = Number.isFinite(minsRaw) ? Math.min(120, Math.max(1, Math.round(minsRaw))) : 1;

  if (!Array.isArray(o.body)) return { ok: false, error: "The post body is missing." };
  if (o.body.length > 500) return { ok: false, error: "Too many blocks (500 max)." };
  const body: PostBlock[] = [];
  for (const [i, b] of o.body.entries()) {
    const r = block(b);
    if (typeof r === "string") return { ok: false, error: `Block ${i + 1}: ${r}` };
    body.push(r);
  }
  if (!body.length) return { ok: false, error: "Write at least one paragraph." };

  const post: Post = { slug, title, category, mins, summary, body };
  const related = str(o.related, 80);
  if (related) post.related = related;
  const date = str(o.date, 10);
  if (date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return { ok: false, error: "Use a real date for the publish date." };
    post.date = date;
  }
  const base = Number(o.baseViews);
  if (Number.isFinite(base) && base > 0) post.baseViews = Math.min(10_000_000, Math.round(base));
  if (o.draft === true) post.draft = true;

  if (o.cover && typeof o.cover === "object") {
    const c = o.cover as Record<string, unknown>;
    const url = imageUrl(c.url);
    if (url) {
      const alt = str(c.alt, 300);
      if (!alt) return { ok: false, error: "The cover image needs alt text." };
      const cover: PostImage = { url, alt };
      const w = dim(c.w), h = dim(c.h);
      if (w && h) Object.assign(cover, { w, h });
      post.cover = cover;
    }
  }
  return { ok: true, post };
}
