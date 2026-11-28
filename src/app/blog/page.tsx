import type { Metadata } from "next";
import Link from "next/link";
import { Shell, PageHead } from "@/components/Shell";
import { getContent } from "@/lib/content";
import { published } from "@/content/posts";

export const metadata: Metadata = { title: "Writing", description: "Breakdowns on growth, GTM and distribution." };

export default async function BlogIndex() {
  const { blog, copy } = await getContent();
  const allPosts = published(blog);
  const t = copy.blog;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={t.title} lede={t.lede} />
      <section className="wrap pb-28 pt-12">
        <div>
          {allPosts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="row md:grid-cols-[180px_1fr_auto] md:items-baseline md:gap-8" style={{ padding: "28px 0" }}>
              <span className="text-[13px] text-faint">{p.category}</span>
              <span>
                <span className="row-title block text-[20px] font-semibold tracking-[-0.02em] transition-colors">{p.title}</span>
                <span className="mt-1 block text-[15px] text-muted">{p.summary}</span>
              </span>
              <span className="text-[13px] text-faint">{p.mins} min</span>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-[14px] text-faint">{t.more}</p>
      </section>
    </Shell>
  );
}
