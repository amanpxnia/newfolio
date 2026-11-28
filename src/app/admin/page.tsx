import Link from "next/link";
import { collections } from "@/content/registry";
import { storeGet, storeMode } from "@/lib/store";
import { overrideKey } from "@/lib/content";
import AdminBar from "@/components/admin/AdminBar";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const edited = await Promise.all(collections.map(async (c) => (await storeGet(overrideKey(c.key))) !== null));
  const local = storeMode() === "local-file";
  return (
    <>
      <AdminBar />
      <main className="mx-auto w-full max-w-[1100px] px-4 pb-24 pt-10 md:px-8">
        <h1 className="text-[34px] font-semibold tracking-[-0.035em]">Edit the site</h1>
        <p className="mt-1 text-[15px] text-muted">Pick a section. Changes go live as soon as you save. Reset brings back the original text.</p>
        {local && process.env.NODE_ENV === "production" && (
          <p className="mt-4 rounded-[10px] border border-rule bg-card p-3 text-[13.5px] text-muted">
            Storage: local files. On Vercel these don&apos;t persist. Connect Upstash Redis to this project (Vercel → Storage).
          </p>
        )}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {collections.map((c, i) => (
            <li key={c.key}>
              <Link href={`/admin/${c.key}`} className="card spot block h-full p-5 transition-colors hover:border-[var(--accent)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[17px] font-semibold tracking-[-0.02em]">{c.label}</span>
                  {edited[i] && <span className="pill" style={{ height: 22, fontSize: 11.5, color: "var(--accent)", borderColor: "var(--accent)" }}>Edited</span>}
                </div>
                <p className="mt-1 text-[14px] text-muted">{c.hint}</p>
                <p className="mt-3 text-[12px] text-faint">Shows on: {c.pages}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
