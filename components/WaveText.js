// Letters lift and change weight on hover (see .ch in globals.css).
export default function WaveText({ text }) {
  return Array.from(text, (c, i) => (
    <span className="ch" aria-hidden="true" key={i}>{c}</span>
  ));
}
