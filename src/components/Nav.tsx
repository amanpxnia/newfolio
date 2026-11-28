"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useContent } from "@/components/ContentProvider";
import type { Copy } from "@/content/copy";
import { Icon } from "@/components/ui/icons";

// Each tag gets its own paper colour, in this order.
const TAG_COLORS = ["var(--t1)", "var(--t2)", "var(--t3)", "var(--t4)", "var(--t5)"];

const navLinks = (t: Copy["nav"]) => [
  { href: "/work", label: t.work },
  { href: "/blog", label: t.writing },
  { href: "/about", label: t.about },
];

const moreLinks = (t: Copy["nav"]) => [
  { href: "/cv", label: t.cv, hint: t.cvHint },
  { href: "/music", label: t.music, hint: t.musicHint },
  { href: "/books", label: t.books, hint: t.booksHint },
  { href: "/gear", label: t.gear, hint: t.gearHint },
  { href: "/socials", label: t.socials, hint: t.socialsHint },
];

function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    setDark(t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);
  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    setDark(!dark);
  };
  return (
    <button onClick={flip} aria-label="Toggle colour theme" className="grid h-8 w-8 place-items-center rounded-[2px] text-muted transition-colors hover:text-ink">
      <Icon name={dark ? "sun" : "moon"} size={14} />
    </button>
  );
}

/** "More" tag with a dropdown: opens on hover or click, closes on outside click or Escape. */
function MoreMenu({ color, delay }: { color: string; delay: number }) {
  const t = useContent().copy.nav;
  const more = moreLinks(t);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  const active = more.some((m) => pathname.startsWith(m.href));
  return (
    <li ref={ref} className="tag-in relative" style={{ animationDelay: `${delay}ms` }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-current={active ? "page" : undefined}
        className="tag"
        style={{ ["--tag-bg" as string]: color }}
      >
        {t.more}
        <Icon name="chevron-down" size={9} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
      </button>
      <div className="absolute left-0 top-full h-3 w-full" aria-hidden />
      <div role="menu" className="more-menu absolute left-1/2 top-[calc(100%+10px)] w-60 -translate-x-1/2 rounded-[4px] border border-rule p-1.5" data-open={open ? "true" : undefined}>
        {more.map((m) => (
          <Link key={m.href} href={m.href} role="menuitem" onClick={() => setOpen(false)} className="block rounded-[2px] px-3 py-2.5 transition-colors hover:bg-[var(--card)]">
            <span className="block font-[family-name:var(--font-space-mono)] text-[13px] uppercase tracking-[-0.01em]">{m.label}</span>
            {m.hint && <span className="block text-[13px] text-faint">{m.hint}</span>}
          </Link>
        ))}
      </div>
    </li>
  );
}

/**
 * Header: name on the left, a row of coloured paper tags in the centre
 * (siblings dim while one is hovered), theme toggle on the right.
 * On phones the tags drop to their own row; no hamburger needed.
 */
export default function Nav() {
  const { copy, profile } = useContent();
  const t = copy.nav;
  const links = navLinks(t);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const items = [
    ...links.map((l, i) => ({ ...l, color: TAG_COLORS[i] })),
  ];

  return (
    <header
      className="sticky top-0 z-40 transition-[background-color,border-color] duration-300"
      style={{
        background: scrolled ? "color-mix(in srgb, var(--paper) 82%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--rule)" : "transparent"}`,
      }}
    >
      <div className="wrap grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 py-3.5 md:grid-cols-[1fr_auto_1fr] md:py-5">
        <Link href="/" className="group inline-flex items-center gap-2 justify-self-start" aria-label={`${profile.profile.name}, home`}>
          <span className="dot" aria-hidden />
          <span className="serif text-[19px] leading-none tracking-[-0.03em]">
            {profile.profile.name.split(" ")[0]}
            <span className="italic text-muted transition-colors group-hover:text-accent"> {profile.profile.name.split(" ").slice(1).join(" ")}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="col-span-2 row-start-2 justify-self-center md:col-span-1 md:col-start-2 md:row-start-1">
          <ul className="tags flex flex-wrap items-center justify-center gap-[7px] md:gap-[11px]">
            {items.map((l, i) => (
              <li key={l.href} className="tag-in" style={{ animationDelay: `${i * 60}ms` }}>
                <Link href={l.href} className="tag" aria-current={pathname.startsWith(l.href) ? "page" : undefined} style={{ ["--tag-bg" as string]: l.color }}>
                  {l.label}
                </Link>
              </li>
            ))}
            <MoreMenu color={TAG_COLORS[3]} delay={items.length * 60} />
            <li className="tag-in" style={{ animationDelay: `${(items.length + 1) * 60}ms` }}>
              <Link href="/contact" className="tag" aria-current={pathname.startsWith("/contact") ? "page" : undefined} style={{ ["--tag-bg" as string]: TAG_COLORS[4] }}>
                {t.contact}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="justify-self-end md:col-start-3">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
