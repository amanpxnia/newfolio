"use client";
import { useState } from "react";
import { useContent } from "@/components/ContentProvider";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Icon } from "@/components/ui/icons";

const chip = (on: boolean) =>
  on ? { background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)", height: 34, padding: "0 14px" } : { cursor: "pointer", height: 34, padding: "0 14px" };

export default function CvPicker() {
  const t = useContent().copy.cv;
  const INDUSTRIES = [
    { id: "consumer-tech", label: t.market1 },
    { id: "venture-gtm", label: t.market2 },
    { id: "ai", label: t.market3 },
    { id: "gaming", label: t.market4 },
    { id: "web3-fintech", label: t.market5 },
  ];
  const LEVELS = [
    { id: "executive", label: t.executive, hint: t.executiveHint },
    { id: "manager", label: t.manager, hint: t.managerHint },
    { id: "expert", label: t.expert, hint: t.expertHint },
  ];
  const [ind, setInd] = useState("consumer-tech");
  const [lvl, setLvl] = useState("executive");
  const file = `/cv/${ind}-${lvl}`;
  const indLabel = INDUSTRIES.find((i) => i.id === ind)?.label;
  const lvlObj = LEVELS.find((l) => l.id === lvl)!;

  return (
    <div className="grid gap-10">
      <div>
        <div className="eyebrow mb-3">{t.stepMarket}</div>
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES.map((i) => (
            <button key={i.id} type="button" className="pill" aria-pressed={ind === i.id} style={chip(ind === i.id)} onClick={() => setInd(i.id)}>{i.label}</button>
          ))}
        </div>
      </div>
      <div>
        <div className="eyebrow mb-3">{t.stepLevel}</div>
        <div className="grid gap-3 sm:grid-cols-3">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={lvl === l.id}
              onClick={() => setLvl(l.id)}
              className="card p-5 text-left transition-colors"
              style={lvl === l.id ? { borderColor: "var(--accent)", background: "var(--accent-soft)" } : { cursor: "pointer" }}
            >
              <div className="h3">{l.label}</div>
              <div className="mt-1 text-[14px] text-muted">{l.hint}</div>
            </button>
          ))}
        </div>
      </div>
      <div className="card flex flex-wrap items-center justify-between gap-5 p-6 md:p-8">
        <div>
          <div className="eyebrow">{t.yourCv}</div>
          <div className="mt-1 text-[22px] font-semibold tracking-[-0.03em]">{indLabel} · {lvlObj.label}</div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ShinyButton href={`${file}.pdf`} target="_blank" rel="noopener" size="md">{t.pdf} <Icon name="download" /></ShinyButton>
          <a href={`${file}.docx`} download className="btn btn-ghost">{t.word} <span className="arrow"><Icon name="download" /></span></a>
        </div>
      </div>
    </div>
  );
}
