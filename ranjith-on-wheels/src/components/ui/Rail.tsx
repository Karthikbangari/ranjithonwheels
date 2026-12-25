"use client";

import { useRef, type ReactNode } from "react";
import styles from "./Rail.module.css";

// A sideways row that scrolls natively: swipe, trackpad, arrow keys or the two
// buttons. Nothing is pinned and the page's own scroll is never taken over.
export function Rail({ label, heading, children }: { label: string; heading: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) => {
    const node = track.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * node.clientWidth * 0.75, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <div className={styles.top}>
        <div className={styles.heading}>{heading}</div>
        <div className={styles.buttons}>
          <button type="button" onClick={() => move(-1)} aria-label={`Previous: ${label}`}>
            ←
          </button>
          <button type="button" onClick={() => move(1)} aria-label={`Next: ${label}`}>
            →
          </button>
        </div>
      </div>
      <div className={styles.frame}>
        <ul ref={track} className={styles.track} tabIndex={0} aria-label={label}>
          {children}
        </ul>
      </div>
    </>
  );
}
