"use client";
import { useRef, useState } from "react";
import type { Roadmap as R } from "@/content/types";
import { useReveal } from "@/lib/gsap";
import { Beat, Chapter } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Mascot } from "../ui/Mascot";
import { Button } from "../ui/Button";
import { Dialog } from "../ui/Dialog";
import { ZaloHint } from "../ui/Zalo";

export function Roadmap({ c }: { c: R }) {
  const root = useRef<HTMLElement | null>(null);
  const [tab, setTab] = useState(c.tracks[0]?.id ?? "");
  const [view, setView] = useState<"path" | "sample">("path"); // mobile only; desktop shows both
  const [full, setFull] = useState(false);
  useReveal(root);
  const track = c.tracks.find((t) => t.id === tab) ?? c.tracks[0];

  return (
    <Chapter id="roadmap" sectionRef={root} labelledBy="roadmap-title">
      <Beat tone="orange">
        <div className="max-w-3xl">
          <h2 id="roadmap-title" data-reveal className="h-beat">{c.title}</h2>
          <p data-reveal className="t-lead only-tall mt-1">{c.intro}</p>
        </div>

        {!track ? (
          <p className="card max-w-2xl p-5 text-lg font-semibold">{c.emptyNote}</p>
        ) : (
          <>
            <div role="tablist" aria-label="Chọn môn" className="flex justify-center gap-2 md:gap-3">
              {c.tracks.map((t) => (
                <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} id={`tab-${t.id}`} onClick={() => setTab(t.id)} className={`btn !px-3 !py-2 text-base ${tab === t.id ? "" : "btn-ghost"}`}>
                  <Icon name={t.icon} size={20} />{t.label}
                </button>
              ))}
            </div>

            <div role="tablist" aria-label="Chọn nội dung" className="flex gap-2 md:hidden">
              {([["path", "Lộ trình"], ["sample", c.sampleLabel]] as const).map(([v, l]) => (
                <button key={v} role="tab" type="button" aria-selected={view === v} onClick={() => setView(v)} className={`btn !min-h-11 !py-1 text-base ${view === v ? "btn-zalo" : "btn-ghost"}`}>{l}</button>
              ))}
            </div>

            <div role="tabpanel" id={`panel-${track.id}`} aria-labelledby={`tab-${track.id}`} className="grid w-full max-w-5xl gap-4 text-left md:grid-cols-[1fr_1fr] md:gap-6">
              <ol className={`${view === "path" ? "grid" : "hidden"} gap-2 md:grid md:gap-3`}>
                {track.levels.map((l, i) => (
                  <li key={l.name} className="card c-tight flex items-center gap-3 p-3 md:p-4">
                    <span className="c-sm grid h-11 w-11 shrink-0 place-items-center rounded-full border-[3px] border-cocoa bg-sun-500 font-display text-xl font-extrabold">{i + 1}</span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-extrabold md:text-xl">{l.name}</h3>
                      <p className="c-hide text-sm md:text-base">{l.summary}</p>
                    </div>
                    {i === 0 && <span className="anim-bob c-hide ml-auto hidden shrink-0 md:block"><Mascot mood="happy" size={44} /></span>}
                  </li>
                ))}
              </ol>

              <article className={`card c-tight flex-col gap-2 p-4 md:flex md:p-5 ${view === "sample" ? "flex" : "hidden"}`}>
                <p className="font-display text-base font-bold">{c.sampleLabel}</p>
                <h3 className="text-xl font-extrabold md:text-2xl">{track.sample.title}</h3>
                <dl className="space-y-1">
                  <div><dt className="font-extrabold">🎯 Mục tiêu</dt><dd className="line-clamp-2">{track.sample.goal}</dd></div>
                  <div className="c-hide"><dt className="font-extrabold">📚 Nội dung</dt><dd className="line-clamp-2">{track.sample.content}</dd></div>
                  <div className="c-hide"><dt className="font-extrabold">✏️ Bài tập</dt><dd className="line-clamp-2">{track.sample.exercise}</dd></div>
                </dl>
                <Button variant="ghost" icon="book" className="mt-1 self-start !py-2" aria-haspopup="dialog" onClick={() => setFull(true)}>Xem đầy đủ</Button>
              </article>
            </div>
            <Dialog open={full} onClose={() => setFull(false)} title={track.sample.title}>
              <dl className="space-y-3">
                <div><dt className="font-extrabold">🎯 Mục tiêu</dt><dd>{track.sample.goal}</dd></div>
                <div><dt className="font-extrabold">📚 Nội dung</dt><dd>{track.sample.content}</dd></div>
                <div><dt className="font-extrabold">✏️ Bài tập</dt><dd>{track.sample.exercise}</dd></div>
              </dl>
            </Dialog>
          </>
        )}
        <ZaloHint text={c.zaloHint} />
      </Beat>
    </Chapter>
  );
}
