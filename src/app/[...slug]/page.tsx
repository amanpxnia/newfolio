import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ShinyButton } from "@/components/ui/shiny-button";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

// Every planned page resolves here until it is built (EXECUTION-PROMPTS steps 7–19).
export default async function Pending({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = "/" + slug.join("/");
  const { copy } = await getContent();
  return (
    <>
      <Nav />
      <main className="wrap py-28 md:py-44">
        <div className="eyebrow">{path}</div>
        <h1 className="h2 mt-4 max-w-[16ch]">{copy.pending.title}</h1>
        <p className="lede mt-5">{copy.pending.body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ShinyButton href="/contact" size="md">{copy.common.getInTouch} <Icon name="arrow-right" /></ShinyButton>
          <Link href="/" className="btn btn-ghost">{copy.common.backHome}</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
