"use client";
import { useEffect, useState } from "react";
import { useContent } from "@/components/ContentProvider";


/**
 * Random headline combos. First render is deterministic (no hydration flicker);
 * after mount it shuffles both halves, never repeating the previous combination.
 * Pauses on hover/focus; static for reduced motion.
 */
function useRandomCombo(whoN: number, outN: number, ms = 3200) {
  const [combo, setCombo] = useState({ w: 0, o: 0, k: 0 });
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => { setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (paused || still) return;
    const pick = (n: number, avoid: number) => {
      let x = Math.floor(Math.random() * n);
      if (x === avoid) x = (x + 1 + Math.floor(Math.random() * (n - 1))) % n;
      return x;
    };
    const t = setInterval(() => {
      setCombo((c) => ({ w: pick(whoN, c.w), o: pick(outN, c.o), k: c.k + 1 }));
    }, ms);
    return () => clearInterval(t);
  }, [paused, still, ms, whoN, outN]);
  return { combo, setPaused };
}

export default function Hero() {
  const { copy, hero, profile } = useContent();
  const t = copy.hero;
  const heroWho = hero.who.length ? hero.who : [""];
  const heroOutcome = hero.outcome.length ? hero.outcome : [""];
  const NAMES = hero.workedWith.flatMap((g) => g.names);
  const { combo, setPaused } = useRandomCombo(heroWho.length, heroOutcome.length);

  return (
    <section className="overflow-x-clip pb-16 pt-14 md:pb-24 md:pt-28">
      <div className="wrap relative isolate" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <p className="eyebrow mb-8 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 md:mb-10">
          <span className="dot" aria-hidden />
          <span className="text-ink">{t.name || profile.profile.name}</span>
          <span className="text-faint" aria-hidden>/</span>
          <span>{t.role}</span>
        </p>
        <h1 className="h1 swap-h1 max-w-[15ch]" aria-label={`${t.prefix} ${heroWho[0]} ${heroOutcome[0]}`}>
          <span aria-hidden>
            {t.prefix} <span key={`w${combo.k}`} className="swap">{heroWho[combo.w % heroWho.length]}</span>{" "}
            <span key={`o${combo.k}`} className="swap accent" style={{ animationDelay: "90ms" }}>{heroOutcome[combo.o % heroOutcome.length]}</span>
          </span>
        </h1>
      </div>

      <div className="wrap mt-16 flex items-center gap-4 md:mt-20">
        <p className="eyebrow shrink-0 text-faint">{t.workedWith}</p>
        <span className="h-px flex-1 bg-[var(--rule)]" aria-hidden />
      </div>
      <div className="marquee mx-auto mt-5 w-full md:w-[80%]" aria-label="Companies worked with">
        <div className="marquee-track">
          {NAMES.map((n) => <span key={n} className="marquee-item">{n}</span>)}
          <span aria-hidden="true" className="contents">
            {NAMES.map((n) => <span key={`dup-${n}`} className="marquee-item">{n}</span>)}
          </span>
        </div>
      </div>
    </section>
  );
}
