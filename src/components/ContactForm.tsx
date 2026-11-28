"use client";
import { useEffect, useState } from "react";
import { useContent } from "@/components/ContentProvider";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Icon } from "@/components/ui/icons";

const NEED_IDS = ["full-time", "fractional", "sprint", "advisory", "other"] as const;

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const t = useContent().copy.contact;
  const NEEDS = [
    { id: "full-time", label: t.needFullTime },
    { id: "fractional", label: t.needFractional },
    { id: "sprint", label: t.needSprint },
    { id: "advisory", label: t.needAdvisory },
    { id: "other", label: t.needOther },
  ];
  const [need, setNeed] = useState("other");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const n = new URLSearchParams(window.location.search).get("need");
    if (n && (NEED_IDS as readonly string[]).includes(n)) setNeed(n);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_website")) return; // honeypot
    let source = "", campaign = "", landing = "";
    try {
      source = sessionStorage.getItem("src") ?? "";
      campaign = sessionStorage.getItem("src_campaign") ?? "";
      landing = sessionStorage.getItem("src_landing") ?? "";
    } catch {}
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"), email: fd.get("email"), company: fd.get("company"),
          message: fd.get("message"), need, source, campaign, landing,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || t.errorGeneric);
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errorGeneric);
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="card p-8 md:p-10" style={{ background: "var(--accent-soft)", borderColor: "transparent" }}>
        <p className="text-[28px] font-semibold tracking-[-0.03em]">{t.sentTitle}</p>
        <p className="mt-2 text-muted">{t.sentBody}</p>
      </div>
    );
  }

  const field = "w-full rounded-[10px] border border-rule bg-card px-4 py-3 text-[16px] outline-none transition-colors focus:border-[var(--accent)]";
  return (
    <form onSubmit={submit} className="grid gap-5" noValidate={false}>
      <fieldset>
        <legend className="eyebrow mb-3">{t.needLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <button
              type="button"
              key={n.id}
              onClick={() => setNeed(n.id)}
              aria-pressed={need === n.id}
              className="pill"
              style={need === n.id ? { background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)", height: 34, padding: "0 14px" } : { cursor: "pointer", height: 34, padding: "0 14px" }}
            >
              {n.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="eyebrow">{t.name}</span>
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="grid gap-2">
          <span className="eyebrow">{t.email}</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="grid gap-2">
        <span className="eyebrow">{t.company} <span className="text-faint">{t.optional}</span></span>
        <input name="company" maxLength={200} autoComplete="organization" className={field} />
      </label>
      <label className="grid gap-2">
        <span className="eyebrow">{t.message}</span>
        <textarea name="message" required rows={5} maxLength={4000} placeholder={t.messagePlaceholder} className={field} />
      </label>
      {/* honeypot for bots */}
      <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-wrap items-center gap-4">
        <ShinyButton type="submit" size="md" disabled={state === "sending"}>
          {state === "sending" ? t.sending : <>{t.send} <Icon name="arrow-right" /></>}
        </ShinyButton>
        {state === "error" && <span className="text-[14px]" style={{ color: "#d14343" }}>{error}</span>}
      </div>
      <p className="text-[13px] text-faint">{t.privacy}</p>
    </form>
  );
}
