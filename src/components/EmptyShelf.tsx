"use client";
import { useContent } from "@/components/ContentProvider";

/** Shown on Music / Books / Gear until items are added (in /admin → Music, books & gear). */
export default function EmptyShelf() {
  const { copy } = useContent();
  return (
    <div className="card p-8 text-center md:p-12">
      <p className="text-[18px] font-semibold tracking-[-0.02em]">{copy.empty.title}</p>
      <p className="mt-2 text-[15px] text-muted">{copy.empty.body}</p>
    </div>
  );
}
