export type Mood = "happy" | "think" | "cheer" | "confused";

// Round friendly buddy (SVG so it can be animated). Final character is subject to the user's mascot decision.
export function Mascot({ mood = "happy", size = 180, className = "" }: { mood?: Mood; size?: number; className?: string }) {
  const eye = mood === "cheer" ? "arc" : "dot";
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Linh vật ThinkAlgo" className={className} data-mood={mood}>
      <g stroke="#4d2a00" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        {/* antenna */}
        <path d="M100 38V18" fill="none" />
        <path d="m100 4 5 9 10 1-7.500 7 2 10-9.500-5-9.500 5 2-10-7.500-7 10-1 5-9Z" fill="#ff9100" className="anim-bob" />
        {/* body */}
        <ellipse cx="100" cy="112" rx="72" ry="68" fill="#f2a900" />
        <ellipse cx="100" cy="132" rx="46" ry="38" fill="#f9e6a8" stroke="none" />
        {/* feet */}
        <ellipse cx="68" cy="178" rx="16" ry="9" fill="#cc6f00" />
        <ellipse cx="132" cy="178" rx="16" ry="9" fill="#cc6f00" />
        {/* arms */}
        <g className={mood === "cheer" ? "anim-wave" : ""}>
          <path d="M30 118c-14 0-20-14-14-24" fill="none" />
        </g>
        <g className={mood === "happy" || mood === "cheer" ? "anim-wave" : ""} style={{ transformOrigin: "170px 120px" }}>
          <path d={mood === "cheer" ? "M170 112c14-6 22-20 14-30" : "M170 118c14 0 20-14 14-24"} fill="none" />
        </g>
      </g>
      {/* cheeks */}
      <ellipse cx="62" cy="122" rx="11" ry="7" fill="#df301c" opacity=".35" />
      <ellipse cx="138" cy="122" rx="11" ry="7" fill="#df301c" opacity=".35" />
      {/* eyes */}
      <g stroke="#4d2a00" strokeWidth="6" strokeLinecap="round" fill="#4d2a00">
        {eye === "arc" ? (
          <>
            <path d="M68 104q10-14 20 0" fill="none" />
            <path d="M112 104q10-14 20 0" fill="none" />
          </>
        ) : (
          <>
            <circle cx="78" cy="102" r={mood === "confused" ? 7 : 8} />
            <circle cx="122" cy="102" r={mood === "confused" ? 10 : 8} />
            <circle cx="80.500" cy="99" r="2.500" fill="#fff" stroke="none" />
            <circle cx="124.500" cy="99" r="2.500" fill="#fff" stroke="none" />
          </>
        )}
        {/* mouth */}
        {mood === "confused" ? (
          <path d="M86 138q8-8 14 0t14 0" fill="none" />
        ) : mood === "think" ? (
          <circle cx="104" cy="138" r="5" fill="none" />
        ) : mood === "cheer" ? (
          <path d="M80 130q20 26 40 0Z" fill="#df301c" />
        ) : (
          <path d="M84 132q16 16 32 0" fill="none" />
        )}
      </g>
      {mood === "confused" && <text x="150" y="60" fontSize="38" fontWeight="800" fill="#df301c" className="anim-bob">?</text>}
    </svg>
  );
}
