import { NextResponse } from "next/server";
import { canEdit, readJson, unauthorized } from "@/lib/admin-auth";
import { readPosts, validatePost, writePosts } from "@/lib/posts";

type Ctx = { params: Promise<{ slug: string }> };
const notFound = () => NextResponse.json({ error: "Post not found." }, { status: 404 });

export async function GET(_: Request, { params }: Ctx) {
  if (!(await canEdit())) return unauthorized();
  const { slug } = await params;
  const post = (await readPosts()).find((p) => p.slug === slug);
  return post ? NextResponse.json({ post }) : notFound();
}

/** Update a post. The slug may change (renaming the URL) as long as it stays unique. */
export async function PUT(req: Request, { params }: Ctx) {
  if (!(await canEdit())) return unauthorized();
  const { slug } = await params;
  const body = await readJson(req);
  if (!body.ok) return body.res;
  const v = validatePost((body.data as { post?: unknown })?.post);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const posts = await readPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return notFound();
  if (v.post.slug !== slug && posts.some((p) => p.slug === v.post.slug)) return NextResponse.json({ error: "A post with that URL slug already exists." }, { status: 409 });
  const next = posts.slice();
  next[i] = v.post;
  await writePosts(next);
  return NextResponse.json({ post: v.post });
}

export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await canEdit())) return unauthorized();
  const { slug } = await params;
  const posts = await readPosts();
  if (!posts.some((p) => p.slug === slug)) return notFound();
  await writePosts(posts.filter((p) => p.slug !== slug));
  return NextResponse.json({ ok: true });
}
