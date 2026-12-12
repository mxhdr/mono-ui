"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { ChevronRightIcon } from "@primer/octicons-react";

/** Place inside a table cell or list item. Keep the detail mounted for both directions. */
export function Disclosure({ label, children }: { label: ReactNode; children: ReactNode }) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <div className="mono-wrap">
      <button
        type="button"
        className="mono-disclosure-trigger mono-press"
        aria-controls={id}
        aria-expanded={open}
        onKeyDown={event => {
          if (event.repeat && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
          }
        }}
        onClick={event => {
          if (open && panel.current?.contains(document.activeElement)) {
            event.currentTarget.focus({ preventScroll: true });
          }
          setOpen(value => !value);
        }}
      >
        <ChevronRightIcon size={16} aria-hidden="true" className="mono-chevron" />
        <span className="mono-wrap">{label}</span>
      </button>
      <div ref={panel} id={id} className="mono-disclosure" data-state={open ? "open" : "closed"} inert={!open}>
        <div className="mono-disclosure-clip">
          <div className="mono-disclosure-body">{children}</div>
        </div>
      </div>
    </div>
  );
}
