import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// Real visitor counter (no fake numbers).
// Deployed: connect Upstash Redis (UPSTASH_REDIS_REST_* or Vercel's KV_REST_API_* names) so the count persists.
// Local dev: falls back to a JSON file in .data/ (git-ignored).
export const dynamic = "force-dynamic";

const KEY = "site:visits";
const FILE = path.join(process.cwd(), ".data", "visits.json");
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

async function redis(cmd: string): Promise<number> {
  const res = await fetch(`${URL_}/${cmd}/${KEY}`, { headers: { Authorization: `Bearer ${TOKEN}` }, cache: "no-store" });
  const data = (await res.json()) as { result: string | number | null };
  return Number(data.result ?? 0);
}

async function fileRead(): Promise<number> {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")).count ?? 0; } catch { return 0; }
}
async function fileIncr(): Promise<number> {
  const n = (await fileRead()) + 1;
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify({ count: n }));
  return n;
}

export async function GET() {
  try {
    const count = URL_ && TOKEN ? await redis("get") : await fileRead();
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: null });
  }
}

export async function POST() {
  try {
    const count = URL_ && TOKEN ? await redis("incr") : await fileIncr();
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: null });
  }
}
