import "server-only";
import { promises as fs } from "fs";
import path from "path";

// Real per-post read counts. Deployed: Upstash Redis (same env as the visitor counter).
// Local dev: .data/views.json. Shown reads = post.baseViews + these real reads.

const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const FILE = path.join(process.cwd(), ".data", "views.json");
const key = (slug: string) => `views:${slug}`;
export const validSlug = (s: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) && s.length <= 80;

async function redis(cmd: unknown[]) {
  const res = await fetch(URL_!, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify(cmd), cache: "no-store" });
  if (!res.ok) throw new Error(`views ${res.status}`);
  return ((await res.json()) as { result: unknown }).result;
}
async function readFile(): Promise<Record<string, number>> {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")); } catch { return {}; }
}

/** Real read counts for many posts at once. Missing/failed = 0. */
export async function getViews(slugs: string[]): Promise<Record<string, number>> {
  const out: Record<string, number> = Object.fromEntries(slugs.map((s) => [s, 0]));
  if (!slugs.length) return out;
  try {
    if (URL_ && TOKEN) {
      const res = (await redis(["MGET", ...slugs.map(key)])) as (string | null)[];
      slugs.forEach((s, i) => (out[s] = Number(res?.[i] ?? 0) || 0));
    } else {
      const data = await readFile();
      slugs.forEach((s) => (out[s] = data[s] ?? 0));
    }
  } catch { /* storage unavailable: show base counts only */ }
  return out;
}

/** Adds one read; returns the new real count, or null if storage is unavailable. */
export async function addView(slug: string): Promise<number | null> {
  try {
    if (URL_ && TOKEN) return Number(await redis(["INCR", key(slug)]));
    const data = await readFile();
    data[slug] = (data[slug] ?? 0) + 1;
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(data));
    return data[slug];
  } catch {
    return null;
  }
}
