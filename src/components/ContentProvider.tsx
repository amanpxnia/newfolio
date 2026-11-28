"use client";
import { createContext, useContext } from "react";
import type { Content } from "@/content/registry";

// The slices client components need (Nav, Hero, forms, socials). Pages pass bigger data as props.
export type ClientContent = Pick<Content, "copy" | "profile" | "hero">;

const Ctx = createContext<ClientContent | null>(null);

export function ContentProvider({ value, children }: { value: ClientContent; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useContent(): ClientContent {
  const v = useContext(Ctx);
  if (!v) throw new Error("useContent must be used inside ContentProvider");
  return v;
}
