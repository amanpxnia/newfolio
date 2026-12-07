import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "About", description: "About Aman Punia." };

// About page: three paragraphs only. Text lives in copy.about.body (editable in /admin → Site text).
export default async function AboutPage() {
  const { copy } = await getContent();
  const t = copy.about;
  return (
    <Shell>
      <article className="wrap pb-[var(--s-section)] pt-[var(--s-section)]">
        <h1 className="sr-only">{t.title} {t.titleAccent}</h1>
        <div className="grid max-w-[62ch] gap-8 text-[clamp(18px,1.5vw,20px)] leading-[1.75] text-ink">
          {t.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </article>
    </Shell>
  );
}
