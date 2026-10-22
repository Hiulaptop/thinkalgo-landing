/** A chapter: anchor target (nav) that may contain one or more Beats. */
export function Chapter({ id, labelledBy, children }: { id: string; labelledBy?: string; children: React.ReactNode }) {
  return <section id={id} aria-labelledby={labelledBy} className="relative">{children}</section>;
}

/** One screen: height = --safe-h (design.md §5). Transparent so the single calm background shows through. */
export function Beat({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={`beat ${className}`}>
      <div className="beat-inner">{children}</div>
    </div>
  );
}

/** The main information frame of a screen: tag, title, up to four key points, at most one primary action. */
export function Frame({ tag, children, className = "" }: { tag?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`frame ${className}`}>
      {tag && <p className="frame-tag">{tag}</p>}
      {children}
    </div>
  );
}
