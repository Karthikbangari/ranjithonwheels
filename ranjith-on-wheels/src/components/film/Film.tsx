"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type FocusEvent } from "react";
import { photoSrc } from "@/content/journey";
import { countriesIn, to, type Lang } from "@/content/lang";
import { film, strips } from "@/content/ride";
import { allowsMotion, clamp, follow, prepare } from "@/lib/scroll";
import styles from "./Film.module.css";

const TOUCH = "(pointer: coarse), (max-aspect-ratio: 1/1)";

/** Two film strips: scrolling runs what it took one way, and what it gave the other. */
export function Film({ lang }: { lang: Lang }) {
  const track = useRef<HTMLElement>(null);
  const countries = countriesIn(lang);
  useEffect(() => {
    const root = track.current;
    if (!root || !allowsMotion()) return;
    // On a touch screen the strips are moved by the finger itself; the good one waits at its other end.
    if (window.matchMedia(TOUCH).matches) {
      const second = root.querySelectorAll<HTMLElement>("[data-window]")[1];
      second.scrollLeft = second.scrollWidth;
      return prepare(root);
    }
    const rows = [...root.querySelectorAll<HTMLElement>("[data-strip]")];
    return follow(root, (p) => {
      rows.forEach((row, i) => {
        const spare = row.scrollWidth - window.innerWidth;
        row.style.transform = `translateX(${-spare * (i ? 1 - p : p)}px)`;
      });
    }).stop;
  }, []);
  // Tabbing to a frame runs the film to it.
  const reach = (event: FocusEvent<HTMLElement>) => {
    const root = track.current!, frame = event.currentTarget.parentElement!, row = frame.parentElement!;
    if (!event.currentTarget.matches(":focus-visible") || !allowsMotion() || window.matchMedia(TOUCH).matches) return;
    const along = clamp((frame.offsetLeft + frame.offsetWidth / 2 - window.innerWidth / 2) / (row.scrollWidth - window.innerWidth));
    const p = row === root.querySelector("[data-strip]") ? along : 1 - along;
    window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY + p * (root.offsetHeight - window.innerHeight), behavior: "instant" });
  };
  return (
    <section ref={track} id="film" className={styles.track}>
      <div className={styles.stage}>
        <h2>{film.title[lang]}</h2>
        {strips.map((strip) => (
          <div key={strip.id} className={styles.row}>
            <p className={styles.name} data-side={strip.id}>{film[strip.id][lang]}</p>
            <div data-window className={styles.window}>
            <ul data-strip className={styles.strip}>
              {strip.frames.map(({ slug, photo, say }) => {
                const country = countries.find((each) => each.slug === slug)!;
                return (
                  <li key={slug + photo}>
                    <Link href={to(lang, `/journey/${slug}`)} onFocus={reach}>
                      <span className={styles.shot}><Image src={photoSrc(slug, photo)} alt={country.photos[photo].alt} fill sizes="(max-width: 860px) 80vw, 44vw" style={{ objectPosition: country.photos[photo].focus ?? "50% 38%" }} /></span>
                      <span className={styles.say}>{say[lang]} <b>{country.name}</b></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
