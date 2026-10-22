import { content } from "@/content";
import { ZaloButton } from "./ui/Zalo";

export function Footer() {
  const { site } = content;
  return (
    <footer className="relative z-[2] -mt-10 rounded-t-[3rem] border-t-[3px] border-cocoa bg-cocoa px-4 pt-14 pb-28 text-cream md:pb-12">
      <div className="container-x flex flex-col items-center gap-4 text-center">
        <p className="font-display text-3xl font-extrabold">{site.name}</p>
        <p className="text-lg">{site.tagline}</p>
        <ZaloButton />
        <p className="text-base">{site.footer.format}</p>
        <p className="text-sm opacity-90">{site.footer.note}</p>
      </div>
    </footer>
  );
}
