import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ScrollProgress, Spotlight } from "@/components/Polish";
import { ShinyButton } from "@/components/ui/shiny-button";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

/** Common page frame: progress bar, cursor spotlight, nav, footer. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Spotlight />
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}

/** "Title" + "accent" → Title <accent>. Used for headings split in the copy file. */
export function Accent({ title, accent }: { title: string; accent?: string }) {
  return <>{title}{accent ? <>{" "}<span className="accent">{accent}</span></> : null}</>;
}

/** Small eyebrow, big title, optional one-liner. */
export function PageHead({ eyebrow, title, lede, back }: { eyebrow: string; title: React.ReactNode; lede?: React.ReactNode; back?: { href: string; label: string } }) {
  return (
    <header className="wrap pb-4 pt-16 md:pt-24">
      {back && <Link href={back.href} className="eyebrow mb-10 inline-block transition-colors hover:text-ink"><Icon name="arrow-left" className="mr-2" />{back.label}</Link>}
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="h2 mt-4 max-w-[18ch]" style={{ fontSize: "clamp(40px, 6.5vw, 76px)", lineHeight: 1.02 }}>{title}</h1>
      {lede && <p className="lede mt-5">{lede}</p>}
    </header>
  );
}

/** Labelled row: label on the left (desktop), content on the right. */
export function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-rule py-10 md:grid-cols-[200px_1fr] md:gap-10 md:py-14">
      <h2 className="eyebrow pt-1">{label}</h2>
      <div className="max-w-[62ch]">{children}</div>
    </section>
  );
}

/** Closing call to action. */
export async function SayHi({ line }: { line?: string }) {
  const { copy } = await getContent();
  return (
    <div className="wrap py-20 text-center md:py-28">
      <p className="h3">{line ?? copy.common.workingOnSimilar}</p>
      <div className="mt-5">
        <ShinyButton href="/contact" size="md">{copy.common.getInTouch} <Icon name="arrow-right" /></ShinyButton>
      </div>
    </div>
  );
}

export function Arrows({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((d) => (
        <li key={d} className="flex gap-3 text-[17px] leading-relaxed">
          <span className="accent mt-[0.45em] select-none" aria-hidden><Icon name="arrow-right" size={11} /></span>
          <span>{d}</span>
        </li>
      ))}
    </ul>
  );
}
