import Link from "next/link";
import { SocialGrid } from "@/components/Socials";
import { ShinyButton } from "@/components/ui/shiny-button";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

/** Conversion block for subpages: talk / advisory CTA + follow the work. */
export default async function LeadBlock() {
  const { copy } = await getContent();
  const t = copy.lead;
  return (
    <section className="border-t border-rule">
      <div className="wrap py-20 md:py-28">
        <div className="text-center">
          <h2 className="h2 mx-auto max-w-[18ch]">{t.title} <span className="accent">{t.titleAccent}</span></h2>
          <p className="lede mx-auto mt-5">{t.lede}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <ShinyButton href="/contact" size="md">{copy.common.getInTouch} <Icon name="arrow-right" /></ShinyButton>
            <Link href="/contact?need=advisory" className="btn btn-ghost">{copy.common.advisoryCall}</Link>
            <Link href="/cv" className="btn btn-ghost">{copy.common.downloadCv}</Link>
          </div>
        </div>
        <div className="mt-20 md:mt-24">
          <div className="sec-head">
            <span className="eyebrow">{t.followEyebrow}</span>
            <h2 className="h2">{t.followTitle}</h2>
            <p className="lede mt-5">{t.followLede}</p>
          </div>
          <SocialGrid />
        </div>
      </div>
    </section>
  );
}
