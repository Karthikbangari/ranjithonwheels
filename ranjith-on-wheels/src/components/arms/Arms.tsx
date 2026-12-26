"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Lang } from "@/content/lang";
import { arms, honoured } from "@/content/ride";
import { site } from "@/content/site";
import { allowsMotion, follow, vars } from "@/lib/scroll";
import styles from "./Arms.module.css";

/** He rides out of the number, arms wide. */
export function Arms({ lang }: { lang: Lang }) {
  const track = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = track.current;
    if (!root || !allowsMotion()) return;
    const set = vars(root);
    return follow(root, (p, x) => {
      set("--p", p);
      set("--x", x);
    }).stop;
  }, []);
  return (
    <>
      <section ref={track} className={styles.track} aria-label={`${site.latest.countryCount} ${arms.countries[lang]}`}>
        <div className={styles.stage}>
          <p className={styles.number}>{site.latest.countryCount}</p>
          <div className={styles.him}><Image src="/media/cut/arms.webp" alt={arms.alt[lang]} fill sizes="(max-aspect-ratio: 1/1) 130vw, 90svh" /></div>
          {/* The six again, only where his hand ends: the photograph stops there, so the arm goes behind the number. */}
          <p className={`${styles.number} ${styles.front}`} aria-hidden="true">{site.latest.countryCount}</p>
          <div className={styles.words}>
            <p>{arms.countries[lang]}</p>
            <p>{arms.count[lang]}</p>
          </div>
        </div>
      </section>
      <section className={styles.honours}>
        <div className={`drift ${styles.photo}`}>
          <Image src="/media/journey/singapore/3.jpg" alt={lang === "te" ? "శాలువా కప్పుకున్న రంజిత్, చుట్టూ భారత జెండాతో ఉత్సాహంగా ఉన్న జనం, సింగపూర్" : "Ranjith wearing a shawl among a cheering crowd in Singapore, the Indian flag held up at night"} fill sizes="(max-width: 860px) 170vw, 100vw" style={{ objectPosition: "45% 50%" }} />
        </div>
        <div>
          <h2>{arms.honours[lang]}</h2>
          <ul>
            {honoured.map((each) => (
              <li key={each.title.en}>
                <h3>{each.title[lang]}</h3>
                <p>{each.text[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
