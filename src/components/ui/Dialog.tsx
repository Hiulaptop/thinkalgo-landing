"use client";
import { useEffect, useRef } from "react";
import { Icon } from "./Icon";

/** Native <dialog>: Esc closes, content scrolls inside (max height = viewport), Lenis ignores it. */
export function Dialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="sheet" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }} aria-label={title}>
      <div data-lenis-prevent className="max-h-[calc(100svh-2rem)] overflow-y-auto p-5 md:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-2xl font-extrabold">{title}</h3>
          <button type="button" onClick={onClose} aria-label="Đóng" className="btn btn-ghost !h-12 !w-12 shrink-0 !p-0"><Icon name="close" /></button>
        </div>
        {open && children}
      </div>
    </dialog>
  );
}
