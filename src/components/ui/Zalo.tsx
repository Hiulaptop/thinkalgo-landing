import { content } from "@/content";
import { LinkButton } from "./Button";

const { contact } = content;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Zalo chat button; `size` large for hero/CTA areas. */
export function ZaloButton({ label = contact.chatLabel, className = "" }: { label?: string; className?: string }) {
  return (
    <LinkButton variant="zalo" icon="chat" href={contact.zaloChatUrl} className={className} {...ext}>
      {label}
    </LinkButton>
  );
}

export function ZaloGroupButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <LinkButton variant="zalo" icon="users" href={contact.zaloGroupUrl} className={className} {...ext}>
      {label}
    </LinkButton>
  );
}

/** Context hint at the end of a chapter (tier 3). */
export function ZaloHint({ text }: { text: string }) {
  return (
    <div className="zalo-hint hidden flex-wrap items-center justify-center gap-4 text-center md:flex">
      <p className="font-bold">{text}</p>
      <ZaloButton label="Hỏi Zalo" />
    </div>
  );
}

/** Mobile bottom bar (tier 1) */
export function ZaloBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-3 border-t-[3px] border-cocoa bg-cream px-3 md:hidden" style={{ height: "var(--bar-h)", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      <LinkButton variant="zalo" icon="chat" href={contact.zaloChatUrl} className="flex-1 !min-h-12 !py-2" {...ext}>{contact.chatLabel}</LinkButton>
      <LinkButton href="#enroll-form" className="flex-1 !min-h-12 !py-2">{contact.trialLabel}</LinkButton>
    </div>
  );
}

/** Desktop floating button (tier 1) */
export function ZaloFab() {
  return (
    <a
      href={contact.zaloChatUrl} {...ext} aria-label={contact.chatLabel}
      className="btn btn-zalo anim-pulse fixed right-6 bottom-6 z-50 hidden h-16 w-16 !rounded-full !p-0 md:inline-flex"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="btn-icon anim-wave">
        <path d="M4 6.500A2.500 2.500 0 0 1 6.500 4h11A2.500 2.500 0 0 1 20 6.500v7a2.500 2.500 0 0 1-2.500 2.500H11l-4.500 4v-4A2.500 2.500 0 0 1 4 13.500v-7Z" />
        <path d="M8.500 9.500h7M8.500 12.500h4" />
      </svg>
    </a>
  );
}
