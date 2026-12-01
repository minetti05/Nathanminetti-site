"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import v from "./ContactSheet.module.css";
import { smartQuotes } from "@/lib/typography";

type Img = { src: string; alt: string; width: number; height: number };
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Every photo in a grid (3 across on desktop, 2 on mobile), whole and uncropped with its
 * Polaroid frame. Tapping one opens a full-screen viewer: arrows or swipe to move in order,
 * Esc or X to close. Uses the native <dialog>, which keeps focus inside and restores it on close.
 */
export function ContactSheet({ images }: { images: Img[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const total = images.length;

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + total) % total)), [total]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [go]);

  const cur = open === null ? null : images[open];

  return (
    <>
      <ol className={`wrap ${v.sheet}`}>
        {images.map((im, i) => (
          <li key={im.src}>
            <button type="button" className={v.sheetBtn} onClick={() => show(i)}>
              <Image
                src={im.src}
                alt={smartQuotes(im.alt)}
                width={im.width}
                height={im.height}
                sizes="(min-width: 48rem) 30vw, 46vw"
                quality={90}
                className={v.sheetImg}
              />
              <span className={v.sheetNum}>{pad(i + 1)}</span>
            </button>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialog}
        className={v.viewer}
        aria-label="Photo viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {cur && open !== null && (
          <>
            <div className={v.viewerTop}>
              <p className={v.counter} aria-live="polite">
                {pad(open + 1)} / {pad(total)}
              </p>
              <button type="button" className={v.close} onClick={close} aria-label="Close viewer">
                ×
              </button>
            </div>
            <figure className={v.stage}>
              <Image
                key={cur.src}
                src={cur.src}
                alt={smartQuotes(cur.alt)}
                width={cur.width}
                height={cur.height}
                sizes="100vw"
                quality={90}
                className={v.stageImg}
              />
            </figure>
            <button type="button" className={`${v.arrow} ${v.prev}`} onClick={() => go(-1)} aria-label="Previous photo">
              ←
            </button>
            <button type="button" className={`${v.arrow} ${v.nextArrow}`} onClick={() => go(1)} aria-label="Next photo">
              →
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
