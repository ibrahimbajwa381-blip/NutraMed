"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * Native <dialog> modal: focus trap, Esc-to-close and inert background come from the browser.
 */
export function Modal({ open, onClose, title, children, closeLabel = "Close", size = "md", bare }: { open: boolean; onClose: () => void; title: string; children: ReactNode; closeLabel?: string; size?: "sm" | "md" | "lg" | "xl"; bare?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const width = { sm: "max-w-md", md: "max-w-xl", lg: "max-w-3xl", xl: "max-w-5xl" }[size];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby={titleId}
      className={`m-auto w-[calc(100%-2rem)] ${width} max-h-[calc(100dvh-2rem)] rounded-card bg-sage-white p-0 text-charcoal shadow-lift`}
    >
      {open && (
        <div className={bare ? "" : "p-6 sm:p-8"}>
          <div className={`flex items-start justify-between gap-4 ${bare ? "absolute inset-x-0 top-0 z-10 p-3" : "mb-6"}`}>
            <h2 id={titleId} className={bare ? "sr-only" : "font-display text-2xl font-semibold"}>{title}</h2>
            <button type="button" onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-charcoal shadow-soft hover:bg-sage-mist">
              <Icon name="close" label={closeLabel} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
