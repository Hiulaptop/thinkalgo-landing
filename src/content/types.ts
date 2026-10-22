export type Status = "ready" | "placeholder";
export type IconName =
  | "code" | "sigma" | "trophy" | "bulb" | "star" | "rocket" | "chat" | "heart"
  | "video" | "note" | "check" | "book" | "puzzle" | "users" | "sparkle"
  | "arrow-down" | "menu" | "close" | "chevron" | "gift" | "shield";

export interface MediaItem { src: string; alt: string; width: number; height: number; priority?: boolean }
export type MediaMap = Record<string, MediaItem>;

export interface Site {
  status: Status; name: string; tagline: string; lang: string; title: string; description: string;
  url: string; ogImage: string; footer: { note: string; format: string };
}
export interface Contact {
  status: Status; zaloChatUrl: string; zaloGroupUrl: string; zaloQr: string | null;
  chatLabel: string; trialLabel: string;
}
export interface Nav { status: Status; items: { label: string; target: string }[] }

export interface Step { icon: IconName; title: string; text: string }

export interface Hook {
  status: Status; id: "hook"; title: string; eyebrow: string; scrollHint: string; zaloHint: string;
  puzzle: { sequence: string[]; options: string[]; answerIndex: number; correct: string; wrong: string };
}
export interface Problem { status: Status; id: "problem"; title: string; lines: string[]; zaloHint: string }
export interface TurningPoint {
  status: Status; id: "turning-point"; title: string; steps: Step[]; punchline: string; zaloHint: string;
}
export interface Journeys {
  status: Status; id: "journeys"; title: string; openLabel: string; roadmapLabel: string; zaloHint: string;
  items: { id: string; icon: IconName; title: string; summary: string; ages: string; learn: string[]; goal: string; roadmapTab: string }[];
}
export interface Lesson {
  status: Status; id: "lesson"; title: string; steps: Step[]; zaloHint: string;
  perks: { icon: IconName; text: string }[];
}
export interface Roadmap {
  status: Status; id: "roadmap"; title: string; intro: string; sampleLabel: string; emptyNote: string; zaloHint: string;
  tracks: {
    status: Status; id: string; label: string; icon: IconName;
    levels: { name: string; summary: string }[];
    sample: { title: string; goal: string; content: string; exercise: string };
  }[];
}
export interface Teachers {
  status: Status; id: "teachers"; title: string; intro: string; emptyNote: string; flipLabel: string; zaloHint: string;
  groups: { id: string; label: string; icon: IconName }[];
  items: { status: Status; group: string; name: string; role: string; photo: string | null; achievements: string[] }[];
}
export interface Parents {
  status: Status; id: "parents"; title: string; intro: string; faqTitle: string; zaloHint: string;
  cards: Step[];
  group: { title: string; text: string; button: string };
  faq: { status: Status; q: string; a: string }[];
}
export interface Enroll {
  status: Status; id: "enroll"; title: string; steps: Step[]; zaloHint: string;
  form: {
    title: string; nameLabel: string; namePlaceholder: string; phoneLabel: string; phonePlaceholder: string;
    submit: string; submitting: string; or: string; privacy: string; success: string;
    errorName: string; errorPhone: string; errorSend: string;
  };
}
