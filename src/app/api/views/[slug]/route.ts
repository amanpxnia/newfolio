import { NextResponse } from "next/server";
import { addView, getViews, validSlug } from "@/lib/views";
import { getContent } from "@/lib/content";
import { published } from "@/content/posts";

// POST: count one read of a published post. GET: its current real count.
export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ slug: string }> };

async function isPublishedPost(slug: string) {
  return validSlug(slug) && published((await getContent()).blog).some((p) => p.slug === slug);
}

export async function GET(_: Request, { params }: Ctx) {
  const { slug } = await params;
  if (!(await isPublishedPost(slug))) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ count: (await getViews([slug]))[slug] });
}

export async function POST(_: Request, { params }: Ctx) {
  const { slug } = await params;
  if (!(await isPublishedPost(slug))) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ count: await addView(slug) });
}
