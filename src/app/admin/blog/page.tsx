import Link from "next/link";
import AdminBar from "@/components/admin/AdminBar";
import PostList from "@/components/admin/PostList";
import { readPosts } from "@/lib/posts";
import { mediaMode } from "@/lib/media";
import { storeMode } from "@/lib/store";
import { Icon } from "@/components/ui/icons";

export const dynamic = "force-dynamic";

export default async function AdminBlog() {
  const posts = await readPosts();
  const prod = process.env.NODE_ENV === "production";
  const warnings = [
    prod && storeMode() === "local-file" && "Posts are saved to local files, which Vercel doesn't keep. Connect Upstash Redis to this project.",
    prod && mediaMode() === "none" && "Image uploads are off. Connect a Vercel Blob store to this project.",
  ].filter(Boolean) as string[];
  return (
    <>
      <AdminBar crumb="Blog" />
      <main className="mx-auto w-full max-w-[1100px] px-4 pb-24 pt-10 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="serif text-[clamp(32px,4.4vw,44px)] leading-[1.02] tracking-[-0.035em]">Blog <span className="italic text-accent">posts.</span></h1>
            <p className="mt-2 text-[15px] text-muted">Write, edit, publish or delete posts. Images upload to the CDN.</p>
          </div>
          <Link href="/admin/blog/new" className="tag" style={{ ["--tag-bg" as string]: "var(--t1)" }}>New post <Icon name="arrow-right" size={11} /></Link>
        </div>
        {warnings.map((w) => (
          <p key={w} className="mt-4 rounded-[3px] border border-[#b7791f]/40 bg-[color-mix(in_srgb,#b7791f_8%,var(--paper))] p-3 text-[13.5px]">{w}</p>
        ))}
        <PostList posts={posts} />
      </main>
    </>
  );
}
