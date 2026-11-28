import type { Metadata } from "next";
import { Shell, PageHead } from "@/components/Shell";
import EmptyShelf from "@/components/EmptyShelf";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Music", description: "What Aman Punia has on repeat." };

export default async function MusicPage() {
  const { more, copy } = await getContent();
  const music = more.music;
  const t = copy.music;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <section className="wrap pb-28 pt-12">
        {music.length === 0 ? <EmptyShelf /> : (
          <ol className="border-t border-rule">
            {music.map((m, i) => {
              const inner = (
                <>
                  <span className="num text-[13px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="row-title block text-[18px] font-semibold tracking-[-0.02em] transition-colors">{m.title}</span>
                    <span className="block text-[14.5px] text-muted">{m.artist}{m.note ? ` · ${m.note}` : ""}</span>
                  </span>
                  {m.link && <span className="accent"><Icon name="arrow-up-right" /></span>}
                </>
              );
              const cls = "row grid-cols-[40px_1fr_auto] items-center gap-4";
              return <li key={`${m.title}-${m.artist}`}>{m.link ? <a href={m.link} target="_blank" rel="noopener" className={cls}>{inner}</a> : <div className={cls}>{inner}</div>}</li>;
            })}
          </ol>
        )}
      </section>
    </Shell>
  );
}
