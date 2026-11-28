"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate, useAnimationFrame, useSpring, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

// Adapted from the AgencyBentoGrid component (21st.dev). Layout and motion kept;
// colours use the site's tokens (so the theme toggle works), and the demo data
// (stock team photos, brand logos, testimonial) is replaced by props fed real data.

export interface GridTile {
  id: string | number;
  row: number;
  col: number;
  name: string;
  /** Short monogram shown on the tile (e.g. "SNX"). */
  mark: string;
}

export interface MarqueeItem {
  name: string;
  icon?: React.ReactNode;
}

export interface AgencyBentoGridProps {
  className?: string;
  teamTitle?: string;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  tiles: GridTile[];
  statValue: number;
  statSuffix?: string;
  statLabel: string;
  statDescription: string;
  partners: MarqueeItem[];
  quoteBrand?: string;
  quote: string;
  quoteAuthor: string;
  quoteRole?: string;
  techTitle: string;
  techStack: MarqueeItem[];
}

function AnimatedNumber({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState(reduce ? value : 0);
  useEffect(() => {
    if (reduce) { setDisplay(value); return; }
    const controls = animate(count, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1] });
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => { controls.stop(); unsub(); };
  }, [value, count, rounded, reduce]);
  return <span className="tabular-nums">{display}</span>;
}

/** Right-to-left marquee that slows on hover. */
function InteractiveMarquee({ children, baseSpeed = 38, gapClass = "gap-3", paddingRight = "12px" }: { children: React.ReactNode; baseSpeed?: number; gapClass?: string; paddingRight?: string }) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const xPercent = useMotionValue(0);
  const factor = useSpring(1, { stiffness: 120, damping: 25 });
  useEffect(() => { factor.set(hovered ? 0.28 : 1); }, [hovered, factor]);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let next = xPercent.get() - (baseSpeed / 1000) * (delta / 16.67) * factor.get();
    if (next <= -100) next += 100;
    xPercent.set(next);
  });
  const x = useTransform(xPercent, (v) => `${v}%`);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="relative flex w-full select-none overflow-hidden">
      {[0, 1].map((i) => (
        <motion.div key={i} aria-hidden={i === 1} style={{ x, paddingRight }} className={cn("flex min-w-full shrink-0 items-center", gapClass)}>
          {children}
        </motion.div>
      ))}
    </div>
  );
}

const fadeR = "pointer-events-none absolute inset-y-0 right-0 z-10 bg-gradient-to-l from-[var(--paper)] via-[color-mix(in_srgb,var(--paper)_80%,transparent)] to-transparent";
const fadeL = "pointer-events-none absolute inset-y-0 left-0 z-10 bg-gradient-to-r from-[var(--paper)] via-[color-mix(in_srgb,var(--paper)_80%,transparent)] to-transparent";

export function AgencyBentoGrid({
  className,
  teamTitle = "Teams I've worked with",
  ctaText = "Send a note",
  ctaHref,
  onCtaClick,
  tiles,
  statValue,
  statSuffix = "",
  statLabel,
  statDescription,
  partners,
  quoteBrand = "How I work",
  quote,
  quoteAuthor,
  quoteRole,
  techTitle,
  techStack,
}: AgencyBentoGridProps) {
  const [hoverId, setHoverId] = useState<string | number | null>(null);

  const card =
    "bg-[var(--paper)] rounded-[22px] border border-rule shadow-[0_1px_2px_rgba(0,0,0,0.02),0_8px_24px_-6px_rgba(0,0,0,0.04)] transition-shadow duration-500 hover:shadow-[0_2px_4px_rgba(0,0,0,0.03),0_16px_32px_-8px_rgba(0,0,0,0.08)]";

  const cardVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
  };

  const CtaTag = ctaHref ? motion.a : motion.button;

  return (
    <section className={cn("flex w-full items-center justify-center rounded-[28px] bg-card p-3.5 antialiased md:p-4", className)}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        transition={{ staggerChildren: 0.08 }}
        className="grid w-full grid-cols-1 gap-3.5 md:grid-cols-12 md:grid-rows-[92px_1fr_92px]"
      >
        {/* CARD 1: teams grid */}
        <motion.div variants={cardVariants} className={cn(card, "flex flex-col justify-between overflow-hidden md:col-span-4 md:row-span-3")}>
          <div className="relative h-[300px] w-full overflow-hidden md:h-[348px]">
            <div className="-ml-[15%] -mt-[38px] grid w-[130%] grid-cols-5 gap-2.5">
              {Array.from({ length: 20 }).map((_, idx) => {
                const r = Math.floor(idx / 5);
                const c = idx % 5;
                const t = tiles.find((m) => m.row === r && m.col === c);
                const isHover = t && hoverId === t.id;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.018, type: "spring", stiffness: 220, damping: 20 }}
                    onMouseEnter={() => t && setHoverId(t.id)}
                    onMouseLeave={() => t && setHoverId(null)}
                    whileHover={t ? { y: -3, scale: 1.04 } : { scale: 0.98 }}
                    className={cn(
                      "relative aspect-square rounded-[15px] transition-colors duration-300",
                      t
                        ? "z-10 cursor-default border border-rule bg-[var(--paper)] p-[3px] shadow-[0_10px_22px_-5px_rgba(0,0,0,0.14),0_2px_6px_-1px_rgba(0,0,0,0.06)]"
                        : "border border-rule bg-card/60",
                    )}
                  >
                    {t && (
                      <>
                        <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-[12px] bg-[var(--accent-soft)]">
                          <motion.span
                            animate={{ scale: isHover ? 1.08 : 1 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            className="font-mono text-[13px] font-semibold tracking-[-0.02em] text-accent"
                          >
                            {t.mark}
                          </motion.span>
                        </div>
                        <motion.div
                          initial={false}
                          animate={{ opacity: isHover ? 1 : 0, y: isHover ? 0 : 4, scale: isHover ? 1 : 0.92 }}
                          transition={{ duration: 0.16 }}
                          className="pointer-events-none absolute -bottom-2.5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[9.5px] font-medium tracking-tight text-[var(--paper)] shadow-md"
                        >
                          {t.name}
                        </motion.div>
                      </>
                    )}
                  </motion.div>
                );
              })}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[var(--paper)] via-[color-mix(in_srgb,var(--paper)_90%,transparent)] to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-8 bg-gradient-to-b from-[color-mix(in_srgb,var(--paper)_50%,transparent)] to-transparent" />
            <div className={cn(fadeL, "z-20 w-7")} />
            <div className={cn(fadeR, "z-20 w-7")} />
          </div>

          <div className="relative z-30 p-6 pt-1">
            <h3 className="mb-3.5 text-[15px] font-medium tracking-[-0.015em]">{teamTitle}</h3>
            <CtaTag
              {...(ctaHref ? { href: ctaHref } : { type: "button" as const, onClick: onCtaClick })}
              whileHover="hover"
              whileTap="tap"
              variants={{ hover: { scale: 1.02, y: -1 }, tap: { scale: 0.97, y: 0 } }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-[12px] bg-ink py-1.5 pl-1.5 pr-4 text-[12.5px] font-medium tracking-[-0.01em] text-[var(--paper)] shadow-[0_1px_2px_rgba(0,0,0,0.2),0_6px_16px_-4px_rgba(0,0,0,0.25)]"
            >
              <motion.span
                variants={{ hover: { rotate: 45, scale: 1.06 }, tap: { scale: 0.92 } }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="flex h-6 w-6 items-center justify-center rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)]"
              >
                <Icon name="arrow-up-right" size={11} />
              </motion.span>
              <span className="pr-0.5">{ctaText}</span>
            </CtaTag>
          </div>
        </motion.div>

        {/* CARD 2: stat */}
        <motion.div variants={cardVariants} className={cn(card, "relative flex min-h-[300px] flex-col justify-between overflow-hidden p-7 md:col-span-4 md:row-span-2 md:min-h-[320px] md:p-8")}>
          <div
            className="pointer-events-none absolute -right-6 -top-4 grid w-[230px] grid-cols-3 gap-2 opacity-70"
            style={{ maskImage: "radial-gradient(circle at 75% 38%, black 15%, transparent 72%)", WebkitMaskImage: "radial-gradient(circle at 75% 38%, black 15%, transparent 72%)" }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-[12px] border border-rule bg-gradient-to-br from-[var(--accent-soft)] via-transparent to-transparent" />
            ))}
          </div>
          <div className="relative z-10">
            <div className="flex select-none items-baseline text-[64px] font-medium leading-[0.95] tracking-[-0.045em] md:text-[74px]">
              <AnimatedNumber value={statValue} />
              {statSuffix && <span className="ml-0.5 text-[56px] font-normal text-accent md:text-[64px]">{statSuffix}</span>}
            </div>
            <p className="mt-2.5 text-[13.5px] tracking-[-0.01em] text-muted">{statLabel}</p>
          </div>
          <p className="relative z-10 mt-10 max-w-[32ch] text-balance text-[13.5px] leading-[1.55] text-muted">{statDescription}</p>
        </motion.div>

        {/* CARD 3: names marquee */}
        <motion.div variants={cardVariants} className={cn(card, "relative flex min-w-0 items-center overflow-hidden px-3 py-4 md:col-span-4 md:row-span-1")}>
          <div className={cn(fadeL, "w-10")} />
          <div className={cn(fadeR, "w-10")} />
          <InteractiveMarquee baseSpeed={26} gapClass="gap-2.5" paddingRight="10px">
            {partners.map((p, i) => (
              <div key={`${p.name}-${i}`} className="flex shrink-0 cursor-default items-center gap-2 rounded-[11px] border border-rule bg-[var(--paper)] px-3 py-1.5 shadow-[0_2px_6px_-1px_rgba(0,0,0,0.05)]">
                {p.icon}
                <span className="whitespace-nowrap text-[12px] font-medium tracking-[-0.01em]">{p.name}</span>
              </div>
            ))}
          </InteractiveMarquee>
        </motion.div>

        {/* CARD 4: quote */}
        <motion.div variants={cardVariants} className={cn(card, "group/quote relative flex flex-col justify-between overflow-hidden p-6 md:col-span-4 md:row-span-1 md:p-7")}>
          <div
            className="pointer-events-none absolute -right-4 -top-4 bottom-0 grid w-[210px] grid-cols-3 gap-1.5 opacity-90 transition-transform duration-700 group-hover/quote:scale-[1.03]"
            style={{ maskImage: "radial-gradient(circle at 80% 50%, black 18%, transparent 72%)", WebkitMaskImage: "radial-gradient(circle at 80% 50%, black 18%, transparent 72%)" }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={cn("aspect-square rounded-[10px] border border-[color-mix(in_srgb,var(--accent)_14%,transparent)]", i === 4 || i === 5 || i === 7 ? "bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]" : "bg-[color-mix(in_srgb,var(--accent)_4%,transparent)]")} />
            ))}
          </div>
          <div className="relative z-10">
            <span className="mb-3 inline-block select-none font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted">{quoteBrand}</span>
            <blockquote className="text-pretty text-[13.5px] leading-[1.55] text-muted">{quote}</blockquote>
          </div>
          <div className="relative z-10 mt-5 flex items-center gap-1.5 text-[12px] tracking-[-0.01em]">
            <span className="font-semibold">— {quoteAuthor}</span>
            {quoteRole && <span className="text-faint">{quoteRole}</span>}
          </div>
        </motion.div>

        {/* CARD 5: channels */}
        <motion.div variants={cardVariants} className={cn(card, "relative flex min-w-0 flex-col items-start justify-between gap-4 overflow-hidden px-7 py-3.5 sm:flex-row sm:items-center md:col-span-8 md:row-span-1")}>
          <h4 className="z-20 shrink-0 text-[13.5px] font-medium tracking-[-0.015em]">{techTitle}</h4>
          <div className="relative w-full min-w-0 flex-1 overflow-hidden py-2.5">
            <div className={cn(fadeL, "w-12")} />
            <div className={cn(fadeR, "w-12")} />
            <InteractiveMarquee baseSpeed={22} gapClass="gap-3.5" paddingRight="14px">
              {techStack.map((t, i) => (
                <div key={`${t.name}-${i}`} title={t.name} className="relative flex h-11 w-11 shrink-0 cursor-default select-none items-center justify-center rounded-[13px] border border-rule bg-card text-ink">
                  {t.icon}
                  <span className="sr-only">{t.name}</span>
                </div>
              ))}
            </InteractiveMarquee>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default AgencyBentoGrid;
