import "server-only";
import { promises as fs } from "fs";
import path from "path";

// Key-value JSON store for admin edits.
// Deployed: Upstash Redis so edits survive deploys. Accepts either the Upstash names
// (UPSTASH_REDIS_REST_URL/TOKEN) or the names Vercel's Upstash integration sets (KV_REST_API_URL/TOKEN).
// Local dev: JSON files in .data/content/ (git-ignored).
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const DIR = path.join(process.cwd(), ".data", "content");
const PREFIX = "content:";

async function redis(cmd: unknown[]) {
  const res = await fetch(URL_!, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`store ${res.status}`);
  return (await res.json()) as { result: unknown };
}

const safe = (key: string) => key.replace(/[^a-zA-Z0-9_-]/g, "");

export async function storeGet<T>(key: string): Promise<T | null> {
  try {
    if (URL_ && TOKEN) {
      const { result } = await redis(["GET", PREFIX + key]);
      return typeof result === "string" ? (JSON.parse(result) as T) : null;
    }
    return JSON.parse(await fs.readFile(path.join(DIR, `${safe(key)}.json`), "utf8")) as T;
  } catch {
    return null;
  }
}

export async function storeSet(key: string, value: unknown): Promise<void> {
  if (URL_ && TOKEN) {
    await redis(["SET", PREFIX + key, JSON.stringify(value)]);
    return;
  }
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(path.join(DIR, `${safe(key)}.json`), JSON.stringify(value, null, 2));
}

export async function storeDel(key: string): Promise<void> {
  if (URL_ && TOKEN) {
    await redis(["DEL", PREFIX + key]);
    return;
  }
  await fs.rm(path.join(DIR, `${safe(key)}.json`), { force: true });
}

export const storeMode = () => (URL_ && TOKEN ? "upstash" : "local-file");
