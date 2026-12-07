"use client";
import Link from "next/link";
import { useContent } from "@/components/ContentProvider";
import { Icon } from "@/components/ui/icons";

/** The only navigation on inner pages (they have no header or footer): a way back home. */
export default function HomeLink() {
  const label = useContent().copy.nav.home;
  return (
    <div className="wrap pt-5 md:pt-6 print:hidden">
      <Link
        href="/"
        aria-label={label}
        title={label}
        className="-ml-2 grid h-8 w-8 place-items-center rounded-[2px] text-ink transition-[color,transform] duration-200 hover:-translate-y-0.5 hover:text-accent"
      >
        <Icon name="home" size={13} />
      </Link>
    </div>
  );
}
