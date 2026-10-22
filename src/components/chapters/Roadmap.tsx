"use client";
import { useState } from "react";
import type { Roadmap as R } from "@/content/types";
import { Beat, Chapter, Frame } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { Dialog } from "../ui/Dialog";

export function Roadmap({ c }: { c: R }) {
  const [tab, setTab] = useState(c.tracks[0]?.id ?? "");
  const [view, setView] = useState<"path" | "sample">("path"); // mobile only; desktop shows both
  const [full, setFull] = useState(false);
  const track = c.tracks.find((t) => t.id === tab) ?? c.tracks[0];

  return (
    <Chapter id="roadmap" labelledBy="roadmap-title">
      <Beat>
        <Frame tag="Lộ trình">
          <h2 id="roadmap-title" className="h-beat">{c.title}</h2>
          {!track ? (
            <p className="tile text-lg font-semibold">{c.emptyNote}</p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div role="tablist" aria-label="Chọn môn" className="flex gap-2">
                  {c.tracks.map((t) => (
                    <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} id={`tab-${t.id}`} onClick={() => setTab(t.id)} className={`btn !px-3 !py-2 text-base ${tab === t.id ? "" : "btn-ghost"}`}>
                      <Icon name={t.icon} size={20} />{t.label}
                    </button>
                  ))}
                </div>
                <div role="tablist" aria-label="Chọn nội dung" className="flex gap-2 md:hidden">
                  {([["path", "Lộ trình"], ["sample", c.sampleLabel]] as const).map(([v, l]) => (
                    <button key={v} role="tab" type="button" aria-selected={view === v} onClick={() => setView(v)} className={`btn !min-h-11 !px-3 !py-1 text-base ${view === v ? "btn-zalo" : "btn-ghost"}`}>{l}</button>
                  ))}
                </div>
              </div>
              <div role="tabpanel" id={`panel-${track.id}`} aria-labelledby={`tab-${track.id}`} className="grid gap-3 md:grid-cols-2 md:gap-6">
                <ol className={`${view === "path" ? "grid" : "hidden"} gap-2 md:grid md:gap-3`}>
                  {track.levels.map((l, i) => (
                    <li key={l.name} className="tile flex items-center gap-3">
                      <span className="c-sm grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-cocoa bg-sun-500 font-display text-lg font-extrabold">{i + 1}</span>
                      <div className="min-w-0">
                        <h3 className="text-lg font-extrabold">{l.name}</h3>
                        <p className="c-hide text-sm md:text-base">{l.summary}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <article className={`tile flex-col gap-2 md:flex ${view === "sample" ? "flex" : "hidden"}`}>
                  <p className="font-display text-sm font-bold opacity-80">{c.sampleLabel}</p>
                  <h3 className="text-lg font-extrabold md:text-xl">{track.sample.title}</h3>
                  <dl className="space-y-1">
                    <div><dt className="font-extrabold">🎯 Mục tiêu</dt><dd className="line-clamp-2">{track.sample.goal}</dd></div>
                    <div className="c-hide"><dt className="font-extrabold">📚 Nội dung</dt><dd className="line-clamp-2">{track.sample.content}</dd></div>
                    <div className="c-hide"><dt className="font-extrabold">✏️ Bài tập</dt><dd className="line-clamp-2">{track.sample.exercise}</dd></div>
                  </dl>
                  <div><Button variant="ghost" icon="book" className="!py-2" aria-haspopup="dialog" onClick={() => setFull(true)}>Xem đầy đủ</Button></div>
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
        </Frame>
      </Beat>
    </Chapter>
  );
}
