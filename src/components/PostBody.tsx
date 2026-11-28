import type { PostBlock, PostImage } from "@/content/posts";
import { Icon } from "@/components/ui/icons";

// Renders a post's blocks. Shared by the public post page and the admin live preview,
// so what you see while editing is exactly what ships.

/** Plain <img> on purpose: CDN URLs are already optimised and w/h stop layout shift. */
export function PostFigure({ img, caption, priority = false }: { img: PostImage; caption?: string; priority?: boolean }) {
  return (
    <figure className="my-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img.url}
        alt={img.alt}
        width={img.w}
        height={img.h}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-auto w-full rounded-[3px] border border-rule bg-card"
      />
      {caption && <figcaption className="eyebrow mt-3 normal-case tracking-normal text-faint">{caption}</figcaption>}
    </figure>
  );
}

export default function PostBody({ body }: { body: PostBlock[] }) {
  return (
    <div className="grid gap-6 text-[18px] leading-[1.7]">
      {body.map((b, i) => {
        if ("img" in b) return <PostFigure key={i} img={{ url: b.img, alt: b.alt, w: b.width, h: b.height }} caption={b.caption} />;
        if ("h" in b) return <h2 key={i} className="serif mt-6 text-[clamp(24px,2.6vw,30px)] leading-[1.15] tracking-[-0.03em]">{b.h}</h2>;
        if ("list" in b)
          return (
            <ul key={i} className="grid gap-3">
              {b.list.map((li, j) => (
                <li key={j} className="flex gap-3"><span className="accent mt-[0.45em] select-none" aria-hidden><Icon name="arrow-right" size={11} /></span><span>{li}</span></li>
              ))}
            </ul>
          );
        if ("quote" in b)
          return (
            <blockquote key={i} className="serif my-4 border-l-2 pl-6 text-[clamp(24px,2.8vw,32px)] italic leading-[1.2] tracking-[-0.03em]" style={{ borderColor: "var(--accent)" }}>
              {b.quote}
            </blockquote>
          );
        return <p key={i}>{b.p}</p>;
      })}
    </div>
  );
}
