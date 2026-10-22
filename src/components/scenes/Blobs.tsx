// CSS-only animated background layer (always on; lightweight fallback for heavy scenes).
const sets: Record<string, string[]> = {
  sun: ["bg-sun-100 top-[8%] left-[6%] h-56 w-56", "bg-pop-orange/40 bottom-[10%] right-[8%] h-72 w-72", "bg-sun-500/40 top-[45%] left-[55%] h-40 w-40"],
  red: ["bg-white/15 top-[10%] right-[10%] h-60 w-60", "bg-sun-500/30 bottom-[12%] left-[8%] h-72 w-72", "bg-white/10 top-[50%] left-[45%] h-40 w-40"],
  aqua: ["bg-white/25 top-[12%] left-[8%] h-64 w-64", "bg-sun-100/40 bottom-[8%] right-[6%] h-72 w-72", "bg-white/15 top-[48%] right-[40%] h-44 w-44"],
  cream: ["bg-sun-100/70 top-[6%] right-[8%] h-60 w-60", "bg-aqua/15 bottom-[10%] left-[6%] h-64 w-64"],
  orange: ["bg-white/25 top-[10%] left-[10%] h-60 w-60", "bg-sun-500/40 bottom-[10%] right-[10%] h-72 w-72", "bg-sun-100/50 top-[55%] left-[50%] h-40 w-40"],
};

export function Blobs({ tone }: { tone: keyof typeof sets }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {sets[tone].map((c, i) => (
        <span key={i} className={`blob absolute ${c}`} style={{ animationDelay: `${i * -3}s` }} />
      ))}
    </div>
  );
}
