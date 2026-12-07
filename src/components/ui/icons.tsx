import type React from "react";

/**
 * Pixel icon set. Every glyph is drawn on a small grid ("#" = filled cell),
 * so icons share the square, typewriter feel of the Space Mono tags and the
 * paper palette. Rendered as one crisp SVG path in currentColor.
 *
 * Add an icon: draw it below as rows of "#" and "." (all rows the same width).
 */
const GRIDS = {
  "arrow-right": [
    ".........",
    "....#....",
    ".....#...",
    "......#..",
    "########.",
    "......#..",
    ".....#...",
    "....#....",
    ".........",
  ],
  "arrow-up-right": [
    ".........",
    "...#####.",
    "......##.",
    ".....#.#.",
    "....#..#.",
    "...#...#.",
    "..#......",
    ".#.......",
    ".........",
  ],
  download: [
    "....#....",
    "....#....",
    "....#....",
    ".#..#..#.",
    "..#.#.#..",
    "...###...",
    "....#....",
    "#.......#",
    "#########",
  ],
  "chevron-down": [
    ".#.....#.",
    "..#...#..",
    "...#.#...",
    "....#....",
  ],
  close: [
    "#.......#",
    ".#.....#.",
    "..#...#..",
    "...#.#...",
    "....#....",
    "...#.#...",
    "..#...#..",
    ".#.....#.",
    "#.......#",
  ],
  check: [
    "........#",
    ".......#.",
    "......#..",
    "#....#...",
    ".#..#....",
    "..##.....",
  ],
  sun: [
    "....#....",
    ".#.....#.",
    "...###...",
    "..#####..",
    "#.#####.#",
    "..#####..",
    "...###...",
    ".#.....#.",
    "....#....",
  ],
  moon: [
    "..####...",
    ".##......",
    "##.......",
    "##.......",
    "##......#",
    "##.....##",
    ".##...##.",
    "..#####..",
    ".........",
  ],
  home: [
    "....#....",
    "...###...",
    "..##.##..",
    ".##...##.",
    "##.....##",
    ".#.....#.",
    ".#.###.#.",
    ".#.#.#.#.",
    ".###.###.",
  ],
  mail: [
    "###########",
    "##.......##",
    "#.#.....#.#",
    "#..#...#..#",
    "#...#.#...#",
    "#....#....#",
    "#.........#",
    "#.........#",
    "###########",
  ],
  x: [
    "##.......#.",
    ".##.....#..",
    "..##...#...",
    "...##.#....",
    "....##.....",
    "....###....",
    "...#..##...",
    "..#....##..",
    ".#......##.",
    "#........##",
  ],
  linkedin: [
    ".#########.",
    "###########",
    "##.########",
    "###########",
    "##.##...###",
    "##.##.##.##",
    "##.##.##.##",
    "##.##.##.##",
    "##.##.##.##",
    "###########",
    ".#########.",
  ],
  telegram: [
    "..........#",
    "........###",
    "......###.#",
    "....###..#.",
    "..###...#..",
    "###....#...",
    "..##..#....",
    "...#.#.....",
    "...##......",
    "...#.......",
  ],
  devto: [
    ".#############.",
    "###############",
    "##..##...#.#.##",
    "##.#.#.###.#.##",
    "##.#.#..##.#.##",
    "##.#.#.###.#.##",
    "##..##...##.###",
    "###############",
    ".#############.",
  ],
  hackerrank: [
    "....###....",
    "..#######..",
    ".#########.",
    "###.###.###",
    "###.###.###",
    "###.....###",
    "###.###.###",
    "###.###.###",
    ".#########.",
    "..#######..",
    "....###....",
  ],
  producthunt: [
    "...#####...",
    ".#########.",
    "###...#####",
    "###.##.####",
    "###.##.####",
    "###...#####",
    "###.#######",
    "###.#######",
    ".#########.",
    ".#########.",
    "...#####...",
  ],
  paragraph: [
    "..######.",
    ".#####.#.",
    "######.#.",
    ".#####.#.",
    "..####.#.",
    ".....#.#.",
    ".....#.#.",
    ".....#.#.",
    ".....#.#.",
  ],
  youtube: [
    ".#########.",
    "###########",
    "####.######",
    "####..#####",
    "####...####",
    "####..#####",
    "####.######",
    "###########",
    ".#########.",
  ],
  discord: [
    "..##...##..",
    ".#########.",
    "###########",
    "###..#..###",
    "###..#..###",
    "###########",
    "###########",
    ".###...###.",
    "..#.....#..",
  ],
} as const;

export type IconName = keyof typeof GRIDS | "arrow-left" | "arrow-up" | "arrow-down";

const transpose = (g: readonly string[]) => g[0].split("").map((_, c) => g.map((row) => row[c]).join(""));
const mirror = (g: readonly string[]) => g.map((row) => row.split("").reverse().join(""));

function grid(name: IconName): readonly string[] {
  switch (name) {
    case "arrow-left": return mirror(GRIDS["arrow-right"]);
    case "arrow-down": return transpose(GRIDS["arrow-right"]);
    case "arrow-up": return [...transpose(GRIDS["arrow-right"])].reverse();
    default: return GRIDS[name];
  }
}

// One path per icon: each horizontal run of "#" becomes a rectangle.
const cache = new Map<IconName, { d: string; w: number; h: number }>();
function build(name: IconName) {
  const hit = cache.get(name);
  if (hit) return hit;
  const rows = grid(name);
  let d = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      if (row[x] !== "#") { x++; continue; }
      let end = x;
      while (row[end] === "#") end++;
      d += `M${x} ${y}h${end - x}v1h${x - end}z`;
      x = end;
    }
  });
  const out = { d, w: rows[0].length, h: rows.length };
  cache.set(name, out);
  return out;
}

export function Icon({
  name,
  size = 12,
  className = "",
  label,
  style,
}: {
  name: IconName;
  /** Height of the 9-row grid in px; other grids scale to match. */
  size?: number;
  className?: string;
  /** Accessible name. Omit for decorative icons next to text. */
  label?: string;
  style?: React.CSSProperties;
}) {
  const { d, w, h } = build(name);
  const unit = size / 9;
  return (
    <svg
      width={w * unit}
      height={h * unit}
      viewBox={`0 0 ${w} ${h}`}
      fill="currentColor"
      shapeRendering="crispEdges"
      className={`inline-block shrink-0 ${className}`}
      style={{ verticalAlign: "-0.08em", ...style }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={d} />
    </svg>
  );
}

/** Social / brand marks by id, drawn in the same pixel grid. */
export const SOCIAL_ICON: Record<string, IconName> = {
  x: "x",
  linkedin: "linkedin",
  telegram: "telegram",
  discord: "discord",
  youtube: "youtube",
  devto: "devto",
  hackerrank: "hackerrank",
  producthunt: "producthunt",
  paragraph: "paragraph",
  email: "mail",
};
