"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icons";
import { ADMIN_AUTH_DISABLED } from "@/lib/admin-flag";

export default function AdminBar({ crumb }: { crumb?: string }) {
  const router = useRouter();
  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] backdrop-blur">
      {ADMIN_AUTH_DISABLED && (
        <p className="bg-[var(--t4)] px-4 py-1.5 text-center font-[family-name:var(--font-space-mono)] text-[11.5px] uppercase text-[var(--tag-ink)]">
          Login is switched off. Anyone with this link can edit the site.
        </p>
      )}
      <div className="mx-auto flex h-14 w-full max-w-[1100px] items-center justify-between gap-4 px-4 md:px-8">
        <nav className="flex min-w-0 items-center gap-2 text-[14px]">
          <Link href="/admin" className="font-semibold tracking-[-0.01em]">Admin</Link>
          {crumb && <><span className="text-faint">/</span><span className="truncate text-muted">{crumb}</span></>}
        </nav>
        <div className="flex items-center gap-4 text-[14px]">
          <Link href="/" target="_blank" className="text-muted hover:text-ink">View site <Icon name="arrow-up-right" /></Link>
          {!ADMIN_AUTH_DISABLED && <button type="button" onClick={logout} className="text-muted hover:text-ink">Log out</button>}
        </div>
      </div>
    </header>
  );
}
