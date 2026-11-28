import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WorkGrid from "@/components/WorkGrid";
import { getContent } from "@/lib/content";
import { ScrollProgress, Spotlight } from "@/components/Polish";

export const metadata: Metadata = {
  title: "Case studies",
  description: "A few things Aman Punia worked on, and what came of them.",
};

export default async function WorkPage() {
  const { caseStudies, copy } = await getContent();
  const t = copy.work;
  return (
    <>
      <ScrollProgress />
      <Spotlight />
      <Nav />
      <main className="wrap pb-28 pt-16 md:pt-24">
        <div className="eyebrow">{t.eyebrow}</div>
        <h1 className="h2 mt-4" style={{ fontSize: "clamp(40px, 6.5vw, 76px)", lineHeight: 1.02 }}>{t.title}</h1>
        <p className="lede mt-5">{t.lede.replace("{count}", String(caseStudies.length))}</p>
        <div className="mt-14">
          <WorkGrid caseStudies={caseStudies} allLabel={t.filterAll} inProgress={copy.common.inProgress} />
        </div>
      </main>
      <Footer />
    </>
  );
}
