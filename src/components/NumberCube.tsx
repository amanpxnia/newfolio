// A small CSS 3D cube carrying a step number, in the paper-tag colours.
// Tilted to show three faces; spins a full turn when its parent `.group` is hovered.
// Pure CSS (no JS). Reduced motion: stays still.

const FACES = ["front", "back", "right", "left", "top", "bottom"] as const;

export default function NumberCube({ n }: { n: number }) {
  const label = String(n).padStart(2, "0");
  return (
    <div className="cube-scene" style={{ ["--cube-c" as string]: `var(--t${((n - 1) % 5) + 1})` }} aria-hidden>
      <div className="cube">
        {FACES.map((f) => (
          <span key={f} className={`cube-face cube-${f}`}>
            {f === "front" || f === "back" ? label : ""}
          </span>
        ))}
      </div>
    </div>
  );
}
