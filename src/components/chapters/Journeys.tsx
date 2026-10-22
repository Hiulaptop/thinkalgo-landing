"use client";
import { useState } from "react";
import type { Journeys as J } from "@/content/types";
import { Beat, Chapter, Frame } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { LinkButton } from "../ui/Button";

/** Both programs side by side on desktop (main info visible at once); tabs on mobile. */
export function Journeys({ c }: { c: J }) {
  const [tab, setTab] = useState(c.items[0]?.id ?? "");
  return (
    <Chapter id="journeys" labelledBy="journeys-title">
      <Beat>
        <Frame tag="Chương trình">
          <h2 id="journeys-title" className="h-beat">{c.title}</h2>
          <div role="tablist" aria-label="Chọn chương trình" className="flex gap-2 md:hidden">
            {c.items.map((it) => (
              <button key={it.id} role="tab" type="button" aria-selected={tab === it.id} onClick={() => setTab(it.id)} className={`btn !px-3 !py-2 text-base ${tab === it.id ? "" : "btn-ghost"}`}>
                <Icon name={it.icon} size={20} />{it.title.split(" ")[0]}
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {c.items.map((it) => (
              <article key={it.id} className={`tile flex-col gap-2 md:flex ${tab === it.id ? "flex" : "hidden"}`}>
                <div className="flex items-center gap-3">
                  <span className="c-hide grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-[3px] border-cocoa bg-sun-500"><Icon name={it.icon} size={28} /></span>
                  <div>
                    <h3 className="text-xl font-extrabold md:text-2xl">{it.title}</h3>
                    <p className="c-hide text-sm opacity-80">{it.ages}</p>
                  </div>
                </div>
                <p className="c-hide font-bold">{it.summary}</p>
                <ul className="space-y-1">
                  {it.learn.map((l) => <li key={l} className="flex items-start gap-2"><Icon name="check" size={20} className="mt-0.5 text-aqua" />{l}</li>)}
                </ul>
                <p className="font-bold">🎯 {it.goal}</p>
              </article>
            ))}
          </div>
          <div><LinkButton href="#roadmap" icon="rocket">{c.roadmapLabel}</LinkButton></div>
        </Frame>
      </Beat>
    </Chapter>
  );
}
