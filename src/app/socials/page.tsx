import type { Metadata } from "next";
import Link from "next/link";
import { Shell, PageHead } from "@/components/Shell";
import { SocialGrid } from "@/components/Socials";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Socials", description: "Where to find Aman Punia online." };

export default async function SocialsPage() {
  const t = (await getContent()).copy.socials;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <section className="wrap pb-28 pt-12">
        <SocialGrid />
        <p className="mt-8 text-[14px] text-faint">
          {t.impersonators} <Link href="/verify" className="tlink">{t.impersonatorsLink}</Link>.
        </p>
      </section>
    </Shell>
  );
}
