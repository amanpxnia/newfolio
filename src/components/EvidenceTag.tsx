import type { Evidence } from "@/content/site";

/** Small label under a metric: company-level or reported-during-engagement numbers are always flagged. */
export default function EvidenceTag({ e, className = "", style }: { e: Evidence; className?: string; style?: React.CSSProperties }) {
  if (e === "mine") return null;
  return (
    <span className={`tag-company ${className}`} style={style} title={e === "company" ? "Company-level figure, not attributed to marketing alone" : "Account/project figure reported for the engagement period"}>
      {e === "company" ? "Company context" : "Reported during engagement"}
    </span>
  );
}
