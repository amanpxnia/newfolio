import { notFound } from "next/navigation";
import { collections, defaults, deepMerge, isCollection } from "@/content/registry";
import { storeGet } from "@/lib/store";
import { overrideKey } from "@/lib/content";
import AdminBar from "@/components/admin/AdminBar";
import Editor from "@/components/admin/Editor";

export const dynamic = "force-dynamic";

const PREVIEW: Record<string, string> = { copy: "/", hero: "/", home: "/", blog: "/blog", caseStudies: "/portfolio", caseDepth: "/portfolio", markets: "/work", profile: "/contact", more: "/music", cv: "/cv" };

export default async function EditCollection({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!isCollection(key)) notFound();
  const meta = collections.find((c) => c.key === key)!;
  const over = await storeGet<unknown>(overrideKey(key));
  const value = deepMerge(defaults[key], over);
  return (
    <>
      <AdminBar crumb={meta.label} />
      <Editor collection={key} label={meta.label} hint={meta.hint} initial={value} edited={over !== null} preview={PREVIEW[key] ?? "/"} />
    </>
  );
}
