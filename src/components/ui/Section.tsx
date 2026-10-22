import { Blobs } from "../scenes/Blobs";

const tones = {
  hook: { bg: "bg-sun-100", blob: "sun", text: "" },
  problem: { bg: "bg-pop-red", blob: "red", text: "text-white" },
  turning: { bg: "bg-aqua", blob: "aqua", text: "" },
  cream: { bg: "bg-cream", blob: "cream", text: "" },
  sun: { bg: "bg-sun-100", blob: "sun", text: "" },
  orange: { bg: "bg-pop-orange", blob: "orange", text: "" },
  brand: { bg: "bg-sun-500", blob: "sun", text: "" },
} as const;
export type Tone = keyof typeof tones;

/** A chapter: anchor target (nav) that may contain one or more Beats. */
export function Chapter({ id, labelledBy, sectionRef, children }: {
  id: string; labelledBy?: string; sectionRef?: React.Ref<HTMLElement>; children: React.ReactNode;
}) {
  return <section id={id} ref={sectionRef} aria-labelledby={labelledBy} className="relative">{children}</section>;
}

/** One screen: height = --safe-h (design.md §5). Decorative layers sit behind `.beat-inner`. */
export function Beat({ tone, children, className = "", scenes, beatRef, id }: {
  id?: string; tone: Tone; children: React.ReactNode; className?: string; scenes?: React.ReactNode; beatRef?: React.Ref<HTMLDivElement>;
}) {
  const t = tones[tone];
  return (
    <div id={id} ref={beatRef} className={`beat ${t.bg} ${t.text} ${className}`}>
      <Blobs tone={t.blob} />
      {scenes}
      <div className="beat-inner">{children}</div>
    </div>
  );
}
