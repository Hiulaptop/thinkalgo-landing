import type { IconName } from "@/content/types";

// Rounded, chunky 24px icons (design D5). Stroke style keeps them cute and consistent.
const paths: Record<IconName, React.ReactNode> = {
  code: <><path d="m8 7-5 5 5 5" /><path d="m16 7 5 5-5 5" /><path d="m13.5 5-3 14" /></>,
  sigma: <path d="M18 5H6l6 7-6 7h12" />,
  trophy: <><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" /><path d="M12 14v4M8 20h8" /></>,
  bulb: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" /></>,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />,
  rocket: <><path d="M12 3c3.5 1.5 5.5 5 5 9l-2 2.5H9L7 12c-.5-4 1.5-7.500 5-9Z" /><circle cx="12" cy="9.500" r="1.600" /><path d="m9 14.500-2.500 1.500L6 19l3-1M15 14.500l2.500 1.500.5 3-3-1" /></>,
  chat: <><path d="M4 6.500A2.500 2.500 0 0 1 6.500 4h11A2.500 2.500 0 0 1 20 6.500v7a2.500 2.500 0 0 1-2.500 2.500H11l-4.500 4v-4h0A2.500 2.500 0 0 1 4 13.500v-7Z" /><path d="M8.500 9.500h7M8.500 12.500h4" /></>,
  heart: <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10Z" />,
  video: <><rect x="3" y="6" width="12" height="12" rx="3" /><path d="m15 11 6-3.500v9L15 13" /></>,
  note: <><path d="M6 3h9l4 4v14H6V3Z" /><path d="M14 3v5h5M9 13h7M9 17h5" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12.500 3 3 5-6" /></>,
  book: <><path d="M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500v-15Z" /><path d="M4 20.500A2.500 2.500 0 0 0 6.500 23H20v-5" /></>,
  puzzle: <path d="M9 4h3v2a1.500 1.500 0 1 0 3 0V4h4v5h-2a1.500 1.500 0 1 0 0 3h2v7h-5v-2a1.500 1.500 0 1 0-3 0v2H5v-5h2a1.500 1.500 0 1 0 0-3H5V4h4Z" />,
  users: <><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20a6.500 6.500 0 0 1 13 0" /><circle cx="17" cy="9" r="2.500" /><path d="M17 14a5 5 0 0 1 4.500 5" /></>,
  sparkle: <><path d="M12 3c.6 4.500 2.500 6.400 7 7-4.500.6-6.400 2.500-7 7-.6-4.500-2.500-6.400-7-7 4.500-.6 6.400-2.500 7-7Z" /><path d="M19 17.500v3M17.500 19h3" /></>,
  "arrow-down": <path d="M12 4v15m0 0-6-6m6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  chevron: <path d="m7 10 5 5 5-5" />,
  gift: <><rect x="3" y="9" width="18" height="12" rx="2" /><path d="M2 9h20v3H2zM12 9v12M12 9c-3 0-5-1-4.500-3s3.500-1.500 4.500 3Zm0 0c3 0 5-1 4.500-3S13 4.500 12 9Z" /></>,
  shield: <><path d="M12 3 4.500 6v6c0 4.500 3.200 7.500 7.500 9 4.300-1.500 7.500-4.500 7.500-9V6L12 3Z" /><path d="m9 12 2.200 2.200L15.500 10" /></>,
};

export function Icon({ name, size = 28, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`btn-icon shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  );
}
