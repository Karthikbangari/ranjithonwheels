"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { to, type Lang } from "@/content/lang";
import { night } from "@/content/ride";
import { allowsMotion, follow, vars } from "@/lib/scroll";
import styles from "./Night.module.css";

/** The hero again, at night: one wheel still empty. */
export function Night({ lang }: { lang: Lang }) {
  const track = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = track.current;
    if (!root || !allowsMotion()) return;
    const set = vars(root);
    return follow(root, (p) => set("--p", p)).stop;
  }, []);
  return (
    <section ref={track} id="next" className={styles.track}>
      <div className={styles.stage}>
        <div className={styles.stars} />
        <div className={styles.him} role="img" aria-label={night.alt[lang]}>
          <span className={styles.last}><Image src="/media/journey/united-arab-emirates/1.jpg" alt="" fill sizes="(max-aspect-ratio: 1/1) 55vw, 42vh" style={{ objectPosition: "66% 45%" }} /></span>
          <span className={styles.empty} />
          <Image src="/media/cut/lift-rim.webp" alt="" fill sizes="(max-aspect-ratio: 1/1) 100vw, 60vw" />
        </div>
        <div className={styles.words}>
          <h2>{night.title[lang]}</h2>
          <p>{night.now[lang]}</p>
          <p className={styles.ask}>{night.ask[lang]}</p>
          <p className={styles.act}>
            <a href="#upi" className={styles.help}>{night.help[lang]}</a>
            <Link href={to(lang, "/story")} className="link">{lang === "te" ? "పూర్తి కథ చదవండి" : "Read his whole story"}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
