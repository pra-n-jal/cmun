// Tilted red/blue ribbon divider. Slides sideways with scroll (see ScrollFX).
export default function Band({ text, tone = "", rev = false }) {
  return (
    <div className={`band ${tone} ${rev ? "rev" : ""}`} aria-hidden="true">
      <span>{text.repeat(6)}</span>
    </div>
  );
}
