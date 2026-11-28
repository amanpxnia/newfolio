"use client";
import { Icon } from "@/components/ui/icons";

export default function PrintButton({ label }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-ghost print:hidden">
      {label} <span className="arrow"><Icon name="download" /></span>
    </button>
  );
}
