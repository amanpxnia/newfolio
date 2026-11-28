import AdminBar from "@/components/admin/AdminBar";
import PostEditor from "@/components/admin/PostEditor";
import { readPosts } from "@/lib/posts";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function NewPost() {
  const [posts, { caseStudies }] = await Promise.all([readPosts(), getContent()]);
  return (
    <>
      <AdminBar crumb="Blog / New post" />
      <PostEditor isNew related={caseStudies.map((c) => ({ slug: c.slug, title: `${c.company}: ${c.title}` }))} categories={[...new Set(posts.map((p) => p.category))]} />
    </>
  );
}
