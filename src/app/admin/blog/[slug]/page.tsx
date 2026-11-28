import { notFound } from "next/navigation";
import AdminBar from "@/components/admin/AdminBar";
import PostEditor from "@/components/admin/PostEditor";
import { readPosts } from "@/lib/posts";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function EditPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [posts, { caseStudies }] = await Promise.all([readPosts(), getContent()]);
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <>
      <AdminBar crumb={`Blog / ${post.title}`} />
      {/* key: remount the editor when the slug changes after a rename */}
      <PostEditor key={post.slug} initial={post} isNew={false} related={caseStudies.map((c) => ({ slug: c.slug, title: `${c.company}: ${c.title}` }))} categories={[...new Set(posts.map((p) => p.category))]} />
    </>
  );
}
