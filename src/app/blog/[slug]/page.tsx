import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, SayHi } from "@/components/Shell";
import { allPosts as defaultPosts, formatDate, published } from "@/content/posts";
import ReadCount from "@/components/ReadCount";
import { getViews } from "@/lib/views";
import PostBody, { PostFigure } from "@/components/PostBody";
import { isAdmin } from "@/lib/admin-auth";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";
import ClientLogo from "@/components/ClientLogo";

export const dynamicParams = true;
export function generateStaticParams() {
  return defaultPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getContent()).blog.find((x) => x.slug === slug);
  // Drafts leak nothing (not even the title) unless an admin is signed in.
  if (!p || (p.draft && !(await isAdmin()))) return {};
  return {
    title: p.title,
    description: p.summary,
    robots: p.draft ? { index: false } : undefined,
    openGraph: { title: p.title, description: p.summary, type: "article", images: p.cover ? [{ url: p.cover.url, alt: p.cover.alt }] : undefined },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { blog: allPosts, caseStudies, copy } = await getContent();
  const t = copy.blog;
  const post = allPosts.find((p) => p.slug === slug);
  // Drafts are visible only to a signed-in admin (for previewing).
  if (!post || (post.draft && !(await isAdmin()))) notFound();
  const related = post.related ? caseStudies.find((c) => c.slug === post.related) : undefined;
  const others = published(allPosts).filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <Shell>
      <article className="wrap pb-10 pt-16 md:pt-24">
        <div className="mx-auto max-w-[680px]">
          <Link href="/blog" className="eyebrow transition-colors hover:text-ink"><Icon name="arrow-left" className="mr-2" />{t.back}</Link>
          {post.draft && <p className="tag pointer-events-none mt-8" style={{ ["--tag-bg" as string]: "var(--t4)" }}>Draft · only you can see this</p>}
          <div className="eyebrow mt-10">
            {post.mins} {t.minRead}
            {post.date && <> · <time dateTime={post.date}>{formatDate(post.date)}</time></>}
            {!post.draft && <> · <ReadCount slug={post.slug} initial={(post.baseViews ?? 0) + (await getViews([post.slug]))[post.slug]} base={post.baseViews ?? 0} /></>}
          </div>
          <h1 className="serif mt-4 text-[clamp(36px,5.6vw,64px)] leading-[1.02] tracking-[-0.04em]">{post.title}</h1>
          <p className="lede mt-5">{post.summary}</p>

          {post.cover && <div className="mt-10"><PostFigure img={post.cover} priority /></div>}

          <div className="mt-12 border-t border-rule pt-12">
            <PostBody body={post.body} />
          </div>

          {related && (
            <Link href={`/work/${related.slug}`} className="card spot group mt-16 block p-7">
              <div className="eyebrow inline-flex items-center gap-2">{t.caseStudy} · <ClientLogo name={related.company} size={13} />{related.company}</div>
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
