"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShinyButton } from "@/components/ui/shiny-button";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    try {
      const res = await fetch("/api/admin/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Sign-in failed.");
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="card grid w-full max-w-[380px] gap-5 p-8">
        <div>
          <div className="eyebrow">Admin</div>
          <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.03em]">Sign in</h1>
          <p className="mt-1 text-[14px] text-muted">Edit any text on the site.</p>
        </div>
        <label className="grid gap-2">
          <span className="eyebrow">Password</span>
          <input name="password" type="password" required autoFocus autoComplete="current-password" className="w-full rounded-[10px] border border-rule bg-card px-4 py-3 text-[16px] outline-none focus:border-[var(--accent)]" />
        </label>
        {error && <p className="text-[14px]" style={{ color: "#d14343" }} role="alert">{error}</p>}
        <ShinyButton type="submit" size="md" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</ShinyButton>
      </form>
    </main>
  );
}
