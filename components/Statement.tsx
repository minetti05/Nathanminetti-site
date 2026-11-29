"use client";

import { useId, useState, type ReactNode } from "react";
import s from "./Statement.module.css";

/**
 * An artist statement. On desktop every paragraph shows. On phones only the first shows,
 * with a "Read the full statement" button that expands the rest (aria-expanded and
 * aria-controls keep it accessible; collapsed text is hidden from screen readers too).
 */
export function Statement({ first, rest }: { first: ReactNode; rest: ReactNode[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={s.statement}>
      {first}
      {rest.length > 0 && (
        <>
          <div id={id} className={open ? s.rest : `${s.rest} ${s.collapsed}`}>
            {rest}
          </div>
          <button
            type="button"
            className={s.toggle}
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Show less" : "Read the full statement"}
          </button>
        </>
      )}
    </div>
  );
}
