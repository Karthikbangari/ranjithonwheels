"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Shot } from "@/components/shot/Shot";
import { allowsMotion, follow, vars } from "@/lib/scroll";
import styles from "./Reveal.module.css";

const spokes = Array.from({ length: 32 }, (_, i) => {
  const rim = (i * Math.PI) / 16;
  const hub = rim + (i % 4 < 2 ? 1.2 : -1.2);
  const at = (angle: number, r: number) => `${(100 + Math.sin(angle) * r).toFixed(1)} ${(100 - Math.cos(angle) * r).toFixed(1)}`;
  return `M${at(hub, 5)}L${at(rim, 92)}`;
}).join("");

type Props = { title: string; line: string; photo: { src: string; alt: string; focus?: string }; hue?: number };

/** A page opens on a turning wheel. Scrolling rolls it open until its photograph is the whole screen. */
export function Reveal({ title, line, photo, hue }: Props) {
  const track = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = track.current;
    if (!root || !allowsMotion()) return;
    const set = vars(root);
    return follow(root, (p) => set("--p", p)).stop;
  }, []);
  return (
    <section ref={track} className={styles.track} style={{ "--h": hue } as CSSProperties} data-long={title.length > 14 || undefined}>
      <div className={styles.stage}>
        <div className={styles.photo}>
          <Shot src={photo.src} alt={photo.alt} focus={photo.focus} priority />
        </div>
        <svg className={styles.rim} viewBox="0 0 200 200" aria-hidden="true">
          <path d={spokes} />
          <circle cx="100" cy="100" r="96" className={styles.tyre} />
          <circle cx="100" cy="100" r="91" />
          <circle cx="100" cy="100" r="5" />
        </svg>
        <div className={styles.words}>
          <h1>{title}</h1>
          <p>{line}</p>
        </div>
      </div>
    </section>
  );
}
