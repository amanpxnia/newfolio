import type { PostBlock } from "@/content/posts";

/**
 * Turns pasted Markdown-ish text into post blocks:
 *   # / ## / ### heading      → heading
 *   - item / * item / 1. item → list (consecutive lines)
 *   > text                    → quote
 *   ![alt](https://…)         → image
 *   blank-line separated text → paragraphs
 * Inline Markdown (**bold**, links) is kept as plain text.
 */
export function markdownToBlocks(src: string): PostBlock[] {
  const out: PostBlock[] = [];
  let para: string[] = [];
  let list: string[] = [];
  const flushPara = () => { if (para.length) { out.push({ p: para.join(" ").trim() }); para = []; } };
  const flushList = () => { if (list.length) { out.push({ list }); list = []; } };

  for (const raw of src.replace(/\r\n?/g, "\n").split("\n")) {
    const line = raw.trim();
    if (!line) { flushPara(); flushList(); continue; }
    const img = line.match(/^!\[([^\]]*)\]\((\S+?)(?:\s+"[^"]*")?\)$/);
    const h = line.match(/^#{1,6}\s+(.*)$/);
    const li = line.match(/^(?:[-*+]|\d+[.)])\s+(.*)$/);
    const q = line.match(/^>\s?(.*)$/);
    if (img) { flushPara(); flushList(); out.push({ img: img[2], alt: img[1] }); }
    else if (h) { flushPara(); flushList(); out.push({ h: h[1].trim() }); }
    else if (li) { flushPara(); list.push(li[1].trim()); }
    else if (q) {
      flushPara(); flushList();
      const prev = out[out.length - 1];
      if (prev && "quote" in prev) prev.quote = `${prev.quote} ${q[1]}`.trim();
      else out.push({ quote: q[1].trim() });
    } else { flushList(); para.push(line); }
  }
  flushPara();
  flushList();
  return out.filter((b) => !("p" in b) || b.p);
}

/** Reading time at ~220 words a minute. */
export function readingMinutes(blocks: PostBlock[]): number {
  const words = blocks
    .map((b) => ("img" in b ? "" : "p" in b ? b.p : "h" in b ? b.h : "quote" in b ? b.quote : b.list.join(" ")))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
