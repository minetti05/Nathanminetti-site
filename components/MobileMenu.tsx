"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * The small-screen menu: a native <details> disclosure (works without JavaScript),
 * closed automatically when a link inside it is tapped or the page changes.
 */
export function MobileMenu({
  className,
  summaryClassName,
  label,
  children,
}: {
  className: string;
  summaryClassName: string;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  // Close whenever the route changes (covers back/forward too).
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  return (
    <details
      ref={ref}
      className={className}
      onClick={(e) => {
        // Close as soon as a link is tapped, even if it points at the current page.
        if ((e.target as HTMLElement).closest("a") && ref.current) ref.current.open = false;
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current?.open) {
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className={summaryClassName}>{label}</summary>
      {children}
    </details>
  );
}
