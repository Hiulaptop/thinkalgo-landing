import type { Lesson as L } from "@/content/types";
import { Beat, Chapter, Frame } from "../ui/Section";
import { Icon } from "../ui/Icon";

export function Lesson({ c }: { c: L }) {
  return (
    <Chapter id="lesson" labelledBy="lesson-title">
      <Beat>
        <Frame tag="Cách học">
          <h2 id="lesson-title" className="h-beat">{c.title}</h2>
          <ol className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="tile">
                <div className="c-hide flex items-center gap-2">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border-[3px] border-cocoa bg-sun-500"><Icon name={s.icon} size={24} /></span>
                  <span className="font-display text-sm font-extrabold opacity-70">Bước {i + 1}</span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold leading-tight">{s.title}</h3>
                <p className="c-hide hidden text-base md:block">{s.text}</p>
              </li>
            ))}
          </ol>
          <ul className="grid gap-2 md:grid-cols-2 md:gap-4">
            {c.perks.map((p) => (
              <li key={p.text} className="flex items-center gap-3 rounded-2xl border-[3px] border-cocoa bg-aqua px-4 py-2 text-base font-bold md:text-lg">
                <Icon name={p.icon} size={24} />{p.text}
              </li>
            ))}
          </ul>
        </Frame>
      </Beat>
    </Chapter>
  );
}
