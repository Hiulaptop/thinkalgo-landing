"use client";
import { useState } from "react";
import Image from "next/image";
import type { MediaMap, Teachers as T } from "@/content/types";
import { Beat, Chapter, Frame } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { Carousel } from "../ui/Carousel";
import { Dialog } from "../ui/Dialog";

export function Teachers({ c, media }: { c: T; media: MediaMap }) {
  const groups = c.groups.filter((g) => c.items.some((t) => t.group === g.id));
  const [group, setGroup] = useState(groups[0]?.id ?? "");
  const [open, setOpen] = useState<string | null>(null);
  const items = c.items.filter((t) => t.group === group);
  const current = c.items.find((t) => `${t.group}-${t.name}` === open);

  return (
    <Chapter id="teachers" labelledBy="teachers-title">
      <Beat>
        <Frame tag="Giảng viên">
          <h2 id="teachers-title" className="h-beat">{c.title}</h2>
          <p className="t-lead c-hide">{c.intro}</p>
          {c.items.length === 0 ? (
            <p className="tile text-lg font-semibold">{c.emptyNote}</p>
          ) : (
            <>
              <div role="tablist" aria-label="Chọn nhóm giảng viên" className="flex gap-2">
                {groups.map((g) => (
                  <button key={g.id} role="tab" type="button" aria-selected={group === g.id} onClick={() => setGroup(g.id)} className={`btn !px-3 !py-2 text-base ${group === g.id ? "" : "btn-ghost"}`}>
                    <Icon name={g.icon} size={20} />{g.label}
                  </button>
                ))}
              </div>
              <Carousel key={group} label="Giảng viên" perView={3}>
                {items.map((t) => {
                  const key = `${t.group}-${t.name}`;
                  const photo = t.photo ? media[t.photo] : null;
                  return (
                    <article key={key} className="tile flex h-full items-center gap-3">
                      <div className="grid h-[72px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-full border-[3px] border-cocoa bg-sun-100">
                        {photo ? <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="h-full w-full object-cover" /> : <Icon name="users" size={34} />}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-extrabold leading-tight">{t.name}</h3>
                        <p className="font-bold">{t.role}</p>
                        <p className="line-clamp-2 text-base">{t.achievements.slice(0, 2).join(" · ")}</p>
                        <Button variant="ghost" icon="star" className="mt-2 !min-h-11 !gap-1 !px-3 !py-1 text-sm" aria-haspopup="dialog" onClick={() => setOpen(key)}>{c.flipLabel}</Button>
                      </div>
                    </article>
                  );
                })}
              </Carousel>
            </>
          )}
        </Frame>
      </Beat>

      <Dialog open={!!current} onClose={() => setOpen(null)} title={current?.name ?? ""}>
        {current && (
          <>
            <p className="mb-2 font-bold">{current.role}</p>
            <ul className="space-y-2">
              {current.achievements.map((a) => <li key={a} className="flex items-start gap-2"><Icon name="trophy" size={20} className="mt-1" />{a}</li>)}
            </ul>
          </>
        )}
      </Dialog>
    </Chapter>
  );
}
