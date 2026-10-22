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

export function Section({
  id, tone, children, className = "", first = false, sectionRef, labelledBy,
}: {
  id: string; tone: Tone; children: React.ReactNode; className?: string; first?: boolean;
  sectionRef?: React.Ref<HTMLElement>; labelledBy?: string;
}) {
  const t = tones[tone];
  return (
    <section
      id={id} ref={sectionRef} aria-labelledby={labelledBy}
      className={`relative overflow-hidden ${t.bg} ${t.text} ${first ? "" : "-mt-10 rounded-t-[3rem]"} ${className}`}
      style={{ zIndex: 1 }}
    >
      <Blobs tone={t.blob} />
      {children}
    </section>
  );
}
