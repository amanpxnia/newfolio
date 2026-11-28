import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, SayHi } from "@/components/Shell";
import { allPosts as defaultPosts } from "@/content/posts";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

export const dynamicParams = true;
export function generateStaticParams() {
  return defaultPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getContent()).blog.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary, type: "article" } } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { blog: allPosts, caseStudies, copy } = await getContent();
  const t = copy.blog;
  const post = allPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const related = post.related ? caseStudies.find((c) => c.slug === post.related) : undefined;
  const others = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <Shell>
      <article className="wrap pb-10 pt-16 md:pt-24">
        <div className="mx-auto max-w-[680px]">
          <Link href="/blog" className="eyebrow transition-colors hover:text-ink"><Icon name="arrow-left" className="mr-2" />{t.back}</Link>
          <div className="eyebrow mt-10">{post.category} · {post.mins} {t.minRead}</div>
          <h1 className="mt-4 text-[clamp(34px,5.2vw,56px)] font-semibold leading-[1.05] tracking-[-0.045em]">{post.title}</h1>
          <p className="lede mt-5">{post.summary}</p>

          <div className="mt-12 grid gap-6 border-t border-rule pt-12 text-[18px] leading-[1.7]">
            {post.body.map((b, i) => {
              if ("h" in b) return <h2 key={i} className="mt-6 text-[22px] font-semibold tracking-[-0.02em]">{b.h}</h2>;
              if ("list" in b)
                return (
                  <ul key={i} className="grid gap-3">
                    {b.list.map((li) => (
                      <li key={li} className="flex gap-3"><span className="accent mt-[0.45em] select-none" aria-hidden><Icon name="arrow-right" size={11} /></span><span>{li}</span></li>
                    ))}
                  </ul>
                );
              if ("quote" in b)
                return (
                  <blockquote key={i} className="my-4 border-l-2 pl-6 text-[clamp(22px,2.6vw,28px)] font-semibold leading-[1.25] tracking-[-0.03em]" style={{ borderColor: "var(--accent)" }}>
                    {b.quote}
                  </blockquote>
                );
              return <p key={i}>{b.p}</p>;
            })}
          </div>

          {related && (
            <Link href={`/work/${related.slug}`} className="card spot group mt-16 block p-7">
              <div className="eyebrow">{t.caseStudy} · {related.company}</div>
              <div className="mt-2 text-[22px] font-semibold tracking-[-0.03em]">
                {related.title}{" "}<span className="accent inline-block transition-transform group-hover:translate-x-1" aria-hidden><Icon name="arrow-right" /></span>
              </div>
            </Link>
          )}

          {others.length > 0 && (
            <div className="mt-16">
              <div className="eyebrow mb-2">{t.readNext}</div>
              {others.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="row">
                  <span className="row-title text-[17px] font-medium transition-colors">{p.title}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </article>
      <SayHi />
    </Shell>
  );
}
