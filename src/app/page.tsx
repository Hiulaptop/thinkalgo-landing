import { content, visible } from "@/content";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ZaloBottomBar, ZaloFab } from "@/components/ui/Zalo";
import { Hook } from "@/components/chapters/Hook";
import { Problem } from "@/components/chapters/Problem";
import { TurningPoint } from "@/components/chapters/TurningPoint";
import { Journeys } from "@/components/chapters/Journeys";
import { Lesson } from "@/components/chapters/Lesson";
import { Roadmap } from "@/components/chapters/Roadmap";
import { Teachers } from "@/components/chapters/Teachers";
import { Parents } from "@/components/chapters/Parents";
import { Enroll } from "@/components/chapters/Enroll";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  const c = content;
  const roadmap = { ...c.roadmap, tracks: visible(c.roadmap.tracks) };
  const teachers = { ...c.teachers, items: visible(c.teachers.items) };
  const parents = { ...c.parents, faq: visible(c.parents.faq) };

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hook c={c.hook} />
        <Problem c={c.problem} />
        <TurningPoint c={c.turningPoint} />
        <Journeys c={c.journeys} />
        <Lesson c={c.lesson} />
        <Roadmap c={roadmap} />
        <Teachers c={teachers} media={c.media} />
        <Parents c={parents} />
        <Enroll c={c.enroll} />
      </main>
      <Footer />
      <ZaloBottomBar />
      <ZaloFab />
      <JsonLd faq={parents.faq} />
    </>
  );
}
