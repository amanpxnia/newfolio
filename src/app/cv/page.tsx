import type { Metadata } from "next";
import { Shell, PageHead, SayHi } from "@/components/Shell";
import CvPicker from "@/components/CvPicker";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "CVs", description: "Role-specific CVs by market and seniority." };

export default async function CvPage() {
  const t = (await getContent()).copy.cv;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <section className="wrap pb-6 pt-12">
        <CvPicker />
      </section>
      <SayHi />
    </Shell>
  );
}
