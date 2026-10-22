import site from "./site.json";
import contact from "./contact.json";
import nav from "./nav.json";
import media from "./media.json";
import hook from "./chapters/01-hook.json";
import problem from "./chapters/02-problem.json";
import turningPoint from "./chapters/03-turning-point.json";
import journeys from "./chapters/04-journeys.json";
import lesson from "./chapters/05-lesson.json";
import roadmap from "./chapters/06-roadmap.json";
import teachers from "./chapters/07-teachers.json";
import parents from "./chapters/08-parents.json";
import enroll from "./chapters/09-enroll.json";
import type {
  Contact, Enroll, Hook, Journeys, Lesson, MediaMap, Nav, Parents, Problem, Roadmap, Site, Teachers, TurningPoint,
} from "./types";

// Placeholder items are hidden in production unless SHOW_PLACEHOLDERS=1 (spec: landing-content).
const showPlaceholders = process.env.NODE_ENV !== "production" || process.env.SHOW_PLACEHOLDERS === "1";

export const isVisible = (item: { status: string }) => item.status === "ready" || showPlaceholders;
export const visible = <T extends { status: string }>(items: T[]): T[] => items.filter(isVisible);

export const content = {
  site: site as Site,
  contact: contact as Contact,
  nav: nav as Nav,
  media: media as MediaMap,
  hook: hook as Hook,
  problem: problem as Problem,
  turningPoint: turningPoint as TurningPoint,
  journeys: journeys as Journeys,
  lesson: lesson as Lesson,
  roadmap: roadmap as Roadmap,
  teachers: teachers as Teachers,
  parents: parents as Parents,
  enroll: enroll as Enroll,
};
