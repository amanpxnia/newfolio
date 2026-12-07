import "server-only";
import { cache } from "react";
import { draftMode } from "next/headers";
import { unstable_noStore as noStore } from "next/cache";
import { storeGet } from "@/lib/store";
import { canEdit } from "@/lib/admin-auth";
import { defaults, deepMerge, type Content, type CollectionKey } from "@/content/registry";

export const overrideKey = (k: CollectionKey) => `c_${k}`;
/** Unsaved edits from the admin's live preview. Only read in draft mode. */
export const draftKey = (k: CollectionKey) => `d_${k}`;

/** True when this request comes from the admin's live preview (draft-mode cookie + admin access). */
async function isPreview(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled && (await canEdit());
  } catch {
    return false; // outside a request (build time)
  }
}

/** Site content with admin overrides applied (and unsaved drafts, in live preview). Deduped per request; never statically cached. */
export const getContent = cache(async (): Promise<Content> => {
  noStore();
  const keys = Object.keys(defaults) as CollectionKey[];
  const preview = await isPreview();
  const values = await Promise.all(
    keys.map(async (k) => (preview ? (await storeGet<unknown>(draftKey(k))) ?? (await storeGet<unknown>(overrideKey(k))) : storeGet<unknown>(overrideKey(k)))),
  );
  const out = { ...defaults } as Record<CollectionKey, unknown>;
  keys.forEach((k, i) => { out[k] = deepMerge(defaults[k], values[i]); });
  return out as Content;
});
