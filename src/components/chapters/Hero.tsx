import type { Hero as HeroContent } from "@/content/types";
import { Beat, Chapter, Frame } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { LinkButton } from "../ui/Button";
import { ZaloButton } from "../ui/Zalo";

export function Hero({ c }: { c: HeroContent }) {
  return (
    <Chapter id="hero" labelledBy="hero-title">
      <Beat>
        <Frame tag={c.eyebrow}>
          <h1 id="hero-title" className="h-hero">{c.headline}</h1>
          <p className="t-lead">{c.subline}</p>
          <ul className="grid gap-2 md:grid-cols-3 md:gap-4">
            {c.highlights.map((h) => (
              <li key={h.title} className="tile flex items-center gap-3 md:items-start">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-[3px] border-cocoa bg-sun-500"><Icon name={h.icon} size={26} /></span>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-extrabold leading-tight">{h.title}</h2>
                  <p className="c-hide hidden text-base md:block">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="hidden flex-wrap gap-3 pb-1 md:flex">
            <ZaloButton />
            <LinkButton href="#enroll-form" icon="rocket">{c.ctaPrimary}</LinkButton>
          </div>
        </Frame>
        <a href="#journeys" className="c-hide flex items-center gap-2 font-display font-bold">
          {c.scrollHint}<Icon name="arrow-down" size={20} />
        </a>
      </Beat>
    </Chapter>
  );
}
