"use client";
import { useState } from "react";
import type { Parents as P } from "@/content/types";
import { Beat, Chapter } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { ZaloGroupButton, ZaloHint } from "../ui/Zalo";

const PER_PAGE = 4;

function GroupCard({ c }: { c: P }) {
  return (
    <div className="card c-tight flex w-full max-w-3xl flex-col items-center gap-3 bg-aqua p-4 text-center md:flex-row md:gap-4 md:p-5 md:text-left">
      <Icon name="users" size={44} />
      <div className="flex-1">
        <h3 className="text-xl font-extrabold md:text-2xl">{c.group.title}</h3>
        <p className="c-hide text-base">{c.group.text}</p>
      </div>
      <ZaloGroupButton label={c.group.button} className="!bg-cream" />
    </div>
  );
}

/** Calm chapter. Desktop: 2 beats (benefits + group, FAQ). Mobile: 3 beats (benefits, group, FAQ). */
export function Parents({ c }: { c: P }) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(c.faq.length / PER_PAGE));
  const shown = c.faq.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <Chapter id="parents" labelledBy="parents-title">
      <Beat tone="cream">
        <div className="max-w-3xl">
          <h2 id="parents-title" className="h-beat">{c.title}</h2>
          <p className="t-lead only-tall mt-1">{c.intro}</p>
        </div>
        <ul className="grid w-full max-w-5xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {c.cards.map((card) => (
            <li key={card.title} className="card flex flex-col items-center gap-1 p-3 text-center md:items-start md:p-4 md:text-left">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border-[3px] border-cocoa bg-sun-500 md:h-12 md:w-12"><Icon name={card.icon} size={26} /></span>
              <h3 className="text-base font-extrabold md:text-lg">{card.title}</h3>
              <p className="c-hide hidden text-base md:block">{card.text}</p>
            </li>
          ))}
        </ul>
        <div className="hidden w-full justify-center md:flex"><GroupCard c={c} /></div>
      </Beat>

      <Beat tone="sun" className="md:!hidden">
        <p className="h-beat max-w-3xl" aria-hidden="true">{c.group.title}</p>
        <GroupCard c={c} />
      </Beat>

      <Beat tone="cream">
        <h3 className="h-beat max-w-3xl">{c.faqTitle}</h3>
        {c.faq.length === 0 ? (
          <p className="card max-w-2xl p-5 font-semibold">Câu hỏi thường gặp sẽ sớm được cập nhật. Phụ huynh có thể hỏi trực tiếp qua Zalo.</p>
        ) : (
          <div className="w-full max-w-3xl text-left">
            <div data-lenis-prevent className="space-y-2 overflow-y-auto md:space-y-3" style={{ maxHeight: "calc(var(--safe-h) - 11rem)" }}>
              {shown.map((f) => (
                <details key={f.q} className="card group p-3 open:bg-white md:p-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-base font-extrabold md:text-lg">
                    {f.q}<Icon name="chevron" className="transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-2">{f.a}</p>
                </details>
              ))}
            </div>
            {pages > 1 && (
              <div className="mt-3 flex items-center justify-center gap-3">
                <Button variant="ghost" className="!min-h-11 !w-12 !p-0" aria-label="Trang trước" disabled={page === 0} onClick={() => setPage(page - 1)}><Icon name="chevron" className="rotate-90" /></Button>
                <span className="font-display font-bold" aria-live="polite">{page + 1} / {pages}</span>
                <Button variant="ghost" className="!min-h-11 !w-12 !p-0" aria-label="Trang sau" disabled={page === pages - 1} onClick={() => setPage(page + 1)}><Icon name="chevron" className="-rotate-90" /></Button>
              </div>
            )}
          </div>
        )}
        <ZaloHint text={c.zaloHint} />
      </Beat>
    </Chapter>
  );
}
