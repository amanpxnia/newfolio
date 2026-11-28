import { NextResponse } from "next/server";
import { canEdit, readJson, unauthorized } from "@/lib/admin-auth";
import { readPosts, validatePost, writePosts } from "@/lib/posts";

// GET: all posts (drafts included). POST: create a post (added to the top).
export async function GET() {
  if (!(await canEdit())) return unauthorized();
  return NextResponse.json({ posts: await readPosts() });
}

export async function POST(req: Request) {
  if (!(await canEdit())) return unauthorized();
  const body = await readJson(req);
  if (!body.ok) return body.res;
  const v = validatePost((body.data as { post?: unknown })?.post);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const posts = await readPosts();
  if (posts.some((p) => p.slug === v.post.slug)) return NextResponse.json({ error: "A post with that URL slug already exists." }, { status: 409 });
  await writePosts([v.post, ...posts]);
  return NextResponse.json({ post: v.post }, { status: 201 });
}
