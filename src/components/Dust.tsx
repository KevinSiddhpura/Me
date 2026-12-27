// Specks that drift down the page margins. Values are spread by index, so
// the server and the browser draw the same ones.
const SPECKS = Array.from({ length: 26 }, (_, i) => {
  const spread = (n: number) => (i * n) % 1;
  return {
    side: i % 2 ? "right" : "left",
    inset: 6 + spread(0.618) * 62,
    size: 2 + Math.round(spread(0.377) * 3),
    duration: 22 + spread(0.733) * 26,
    delay: -spread(0.291) * 48,
    opacity: 0.18 + spread(0.531) * 0.4,
  };
});

export default function Dust() {
  return (
    <div className="dust" aria-hidden="true">
      {SPECKS.map((s, i) => (
        <span
          key={i}
          style={{
            [s.side]: `${s.inset.toFixed(1)}px`,
            width: s.size,
            height: s.size,
            opacity: s.opacity.toFixed(2),
            animationDuration: `${s.duration.toFixed(1)}s`,
            animationDelay: `${s.delay.toFixed(1)}s`,
          }}
        />
      ))}
    </div>
  );
}
