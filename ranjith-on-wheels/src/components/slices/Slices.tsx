"use client";

import { Shot } from "@/components/shot/Shot";
import { prepare } from "@/lib/scroll";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { countriesIn, regionsIn, to, type Lang } from "@/content/lang";
import { slices, slicesTitle } from "@/content/ride";
import styles from "./Slices.module.css";

// The open slice is this many times wider than the others.
const OPEN = 6;
// Stacked slices open on a click only: hovering would slide a country link under the pointer.
const WIDE = "(min-aspect-ratio: 1001/1000)";

/** Six regions, side by side. Touching one opens it, with its countries on glass. */
export function Slices({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(0);
  const countries = countriesIn(lang), regions = regionsIn(lang);
  const list = useRef<HTMLUListElement>(null);
  const finger = useRef(0);
  useEffect(() => prepare(list.current!), []);
  // A finger drawn sideways opens the next region, or the one before.
  const lift = (event: PointerEvent) => {
    const moved = event.clientX - finger.current;
    if (event.pointerType !== "mouse" && Math.abs(moved) > 45) setOpen((now) => Math.min(slices.length - 1, Math.max(0, now + (moved < 0 ? 1 : -1))));
  };
  const unit = 100 / (slices.length - 1 + OPEN);
  return (
    <section id="worlds" className={styles.worlds} aria-labelledby="worlds-title">
      <h2 id="worlds-title">{slicesTitle[lang]}</h2>
      <ul ref={list} className={styles.slices} onPointerDown={(event) => { finger.current = event.clientX; }} onPointerUp={lift}>
        {slices.map((slice, i) => {
          const a = (i + (i > open ? OPEN - 1 : 0)) * unit, b = a + (i === open ? OPEN : 1) * unit, half = (b - a) / 2;
          // Slide the photograph so that he stands in the middle of his slice, never past its edge.
          const slide = (focus: number, at: number) => a + 2 * half * at - Math.min(97 - 2 * half * (1 - at), Math.max(3 + 2 * half * at, focus));
          const style = { "--a": i ? a : -12, "--b": i < slices.length - 1 ? b : 112, "--left": a, "--wide": b - a, "--sx": `${slide(slice.x, 0.5)}%`, "--sy": `${slide(slice.y, i === open ? 0.32 : 0.5)}%`, "--focus": `${slice.x}% ${slice.y}%` } as CSSProperties;
          const name = regions.find(({ id }) => id === slice.region)!.name;
          return (
            <li key={slice.region} data-open={i === open || undefined} style={style} onPointerEnter={(event) => event.pointerType === "mouse" && window.matchMedia(WIDE).matches && setOpen(i)}>
              <div className={styles.photo}><Shot src={slice.src} alt={slice.alt} focus={`${slice.x}% ${slice.y}%`} /></div>
              <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)} onFocus={(event) => event.currentTarget.matches(":focus-visible") && setOpen(i)}><span>{name}</span></button>
              <div className={styles.glass}>
                <p className={styles.region}>{name}</p>
                <h3>{slice.title[lang]}</h3>
                <p>{slice.text[lang]}</p>
                <ul>
                  {countries.filter((country) => country.region === slice.region).map((country) => (
                    <li key={country.slug}><Link href={to(lang, `/journey/${country.slug}`)}>{country.name}</Link></li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
