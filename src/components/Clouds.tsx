// Calm background: soft gradient + a few clouds drifting slowly (CSS only). Static under prefers-reduced-motion.
const CLOUDS = [
  { x: "8%", y: "10%", w: "260px", o: 0.75, d: "110s", delay: "-30s" },
  { x: "55%", y: "22%", w: "190px", o: 0.6, d: "90s", delay: "-70s" },
  { x: "30%", y: "48%", w: "300px", o: 0.65, d: "130s", delay: "-10s" },
  { x: "70%", y: "62%", w: "220px", o: 0.7, d: "100s", delay: "-55s" },
  { x: "12%", y: "78%", w: "180px", o: 0.55, d: "85s", delay: "-40s", desktopOnly: true },
  { x: "48%", y: "86%", w: "250px", o: 0.6, d: "120s", delay: "-90s", desktopOnly: true },
];

export function Clouds() {
  return (
    <div className="sky" aria-hidden="true">
      {CLOUDS.map((c, i) => (
        <div
          key={i} className={`cloud ${c.desktopOnly ? "hidden md:block" : ""}`}
          style={{ "--x": c.x, "--y": c.y, "--w": c.w, "--o": c.o, "--d": c.d, "--delay": c.delay } as React.CSSProperties}
        >
          <svg viewBox="0 0 200 100" fill="#fffdf6">
            <circle cx="60" cy="62" r="30" /><circle cx="100" cy="46" r="38" /><circle cx="146" cy="62" r="30" />
            <rect x="34" y="62" width="140" height="30" rx="15" />
          </svg>
        </div>
      ))}
    </div>
  );
}
