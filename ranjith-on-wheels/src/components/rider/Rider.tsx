"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./Rider.module.css";

/** Ranjith, cut out of his own photograph, crosses the foot of the page as it is read. */
export function Rider() {
  const road = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0, still = 0;
    const move = () => {
      frame = 0;
      const page = document.documentElement;
      road.current?.style.setProperty("--ridden", String(Math.min(1, window.scrollY / Math.max(1, page.scrollHeight - window.innerHeight))));
    };
    const ride = () => {
      wake();
      road.current?.setAttribute("data-riding", "");
      window.clearTimeout(still);
      still = window.setTimeout(() => road.current?.removeAttribute("data-riding"), 700);
    };
    const wake = () => { frame ||= requestAnimationFrame(move); };
    move();
    window.addEventListener("scroll", ride, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(still);
      window.removeEventListener("scroll", ride);
      window.removeEventListener("resize", wake);
    };
  }, []);
  return (
    <div ref={road} className={styles.road} data-rider aria-hidden="true">
      <span className={styles.ridden} />
      <span className={styles.rider}>
        <Image src="/media/cut/rider.webp" alt="" width={640} height={624} sizes="96px" />
      </span>
    </div>
  );
}
