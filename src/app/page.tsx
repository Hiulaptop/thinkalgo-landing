import { content, visible } from "@/content";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ZaloBottomBar, ZaloFab } from "@/components/ui/Zalo";
import { Hero } from "@/components/chapters/Hero";
import { Clouds } from "@/components/Clouds";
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
      <Clouds />
      <Nav />
      <main className="relative z-10">
        <Hero c={c.hero} />
        <Journeys c={c.journeys} />
        <Lesson c={c.lesson} />
        <Roadmap c={roadmap} />
        <Teachers c={teachers} media={c.media} />
        <Enroll c={c.enroll} />
        <Parents c={parents} />
      </main>
      <Footer />
      <ZaloBottomBar />
      <ZaloFab />
      <JsonLd faq={parents.faq} />
    </>
  );
}
