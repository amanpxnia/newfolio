import type { Metadata } from "next";
import { Shell, PageHead } from "@/components/Shell";
import EmptyShelf from "@/components/EmptyShelf";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Books", description: "What Aman Punia is reading." };


export default async function BooksPage() {
  const { more, copy } = await getContent();
  const books = more.books;
  const t = copy.books;
  const label = { reading: t.reading, read: t.read, favourite: t.favourite };
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <section className="wrap pb-28 pt-12">
        {books.length === 0 ? <EmptyShelf /> : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((b) => {
              const inner = (
                <>
                  <span className="pill">{label[b.status]}</span>
                  <span className="mt-4 block text-[19px] font-semibold leading-snug tracking-[-0.02em]">{b.title}</span>
                  <span className="mt-1 block text-[14.5px] text-muted">{b.author}</span>
                  {b.note && <span className="mt-4 block text-[14.5px]">{b.note}</span>}
                </>
              );
              return b.link
                ? <a key={b.title} href={b.link} target="_blank" rel="noopener" className="card spot block p-6">{inner}</a>
                : <div key={b.title} className="card p-6">{inner}</div>;
            })}
          </div>
        )}
      </section>
    </Shell>
  );
}
