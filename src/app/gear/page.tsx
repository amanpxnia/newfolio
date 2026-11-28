import type { Metadata } from "next";
import { Shell, PageHead } from "@/components/Shell";
import EmptyShelf from "@/components/EmptyShelf";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "My gear", description: "The desk, tools and apps Aman Punia uses." };

export default async function GearPage() {
  const { more, copy } = await getContent();
  const gear = more.gear;
  const t = copy.gear;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <section className="wrap pb-28 pt-12">
        {gear.length === 0 ? <EmptyShelf /> : (
          <div className="grid gap-10">
            {gear.map((g) => (
              <div key={g.group} className="grid gap-3 border-t border-rule pt-8 md:grid-cols-[200px_1fr] md:gap-10">
                <h2 className="text-[17px] font-semibold">{g.group}</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {g.items.map((it) => (
                    <li key={it.name} className="card p-5">
                      {it.link ? <a href={it.link} target="_blank" rel="noopener" className="tlink text-[16px] font-semibold">{it.name} <Icon name="arrow-up-right" /></a> : <span className="text-[16px] font-semibold">{it.name}</span>}
                      {it.note && <p className="mt-1 text-[14px] text-muted">{it.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </Shell>
  );
}
