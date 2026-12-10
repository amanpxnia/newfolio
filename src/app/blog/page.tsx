import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { getContent } from "@/lib/content";
import { getViews } from "@/lib/views";
import { formatDate, published } from "@/content/posts";

export const metadata: Metadata = { title: "Writing", description: "Breakdowns on growth, GTM and distribution." };

// Minimal blog index: title, subheading, then read time · date · reads. Newest first.
export default async function BlogIndex() {
  const { blog, copy } = await getContent();
  const t = copy.blog;
  const posts = published(blog);
  const views = await getViews(posts.map((p) => p.slug));
  return (
    <Shell>
      <section className="wrap pb-[var(--s-section)] pt-[var(--s-section)]">
        <div className="mx-auto max-w-[680px]">
          <h1 className="serif text-[clamp(32px,4vw,44px)] leading-[1.05] tracking-[-0.03em]">{t.title}</h1>
          <ol className="mt-[var(--s-section)] grid gap-14">
            {posts.map((p) => {
              const reads = (p.baseViews ?? 0) + (views[p.slug] ?? 0);
              return (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group block">
                    <h2 className="serif text-[clamp(24px,2.6vw,30px)] leading-[1.15] tracking-[-0.025em] transition-colors group-hover:text-accent">{p.title}</h2>
                    <p className="mt-2 text-[16.5px] leading-relaxed text-muted">{p.summary}</p>
                    <p className="eyebrow mt-3 text-faint">
                      {p.mins} {t.minRead}
                      {p.date && <> · <time dateTime={p.date}>{formatDate(p.date)}</time></>}
                      {reads > 0 && <> · {reads.toLocaleString("en-GB")} {reads === 1 ? "read" : "reads"}</>}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </Shell>
  );
}
