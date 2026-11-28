import "server-only";
import { cache } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { storeGet } from "@/lib/store";
import { defaults, deepMerge, type Content, type CollectionKey } from "@/content/registry";

/** Site content with admin overrides applied. Deduped per request; never statically cached. */
export const getContent = cache(async (): Promise<Content> => {
  noStore();
  const keys = Object.keys(defaults) as CollectionKey[];
  const overrides = await Promise.all(keys.map((k) => storeGet<unknown>(`c_${k}`)));
  const out = { ...defaults } as Record<CollectionKey, unknown>;
  keys.forEach((k, i) => { out[k] = deepMerge(defaults[k], overrides[i]); });
  return out as Content;
});

export const overrideKey = (k: CollectionKey) => `c_${k}`;
