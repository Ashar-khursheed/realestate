/**
 * Bade naam chalte rehte hain. Do layers: neeche outline, upar solid —
 * solid layer par center mask laga hai, is liye jo naam beech se guzarta hai wo bhar jata hai.
 */
export default function Marquee({ items, reverse = false, speed = 45 }: { items: string[]; reverse?: boolean; speed?: number }) {
  const row = [...items, ...items];
  const track = (
    <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
      {row.map((t, i) => (
        <span key={i} className="marquee-item">
          {t}
          <i className="diamond" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${reverse ? "reverse" : ""}`} aria-hidden>
      <div className="marquee-layer outline">{track}</div>
      <div className="marquee-layer solid">{track}</div>
    </div>
  );
}
