"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type FocusEvent } from "react";
import { countries as route, photoSrc } from "@/content/journey";
import { countriesIn, to as path, type Lang } from "@/content/lang";
import { site } from "@/content/site";
import { allowsMotion, clamp, follow, mix, smooth } from "@/lib/scroll";
import { cropped } from "@/lib/photo";
import styles from "./Wheel.module.css";

const count = route.length;
const words = {
  en: {
    title: "One wheel, every road",
    hint: "Scroll to turn it. Choose a photograph to step inside.",
    countries: "countries",
    note: `on this wheel. He counts ${site.latest.countryCount}; two we could not name.`,
  },
  te: {
    title: "ఒకే చక్రం, ఎన్నో దారులు",
    hint: "తిప్పడానికి స్క్రోల్ చేయండి. లోపలికి వెళ్లడానికి ఒక ఫోటో ఎంచుకోండి.",
    countries: "దేశాలు",
    note: `ఈ చక్రంలో ఉన్నాయి. అతని లెక్క ${site.latest.countryCount}. రెండింటి పేర్లు మాకు తెలియలేదు.`,
  },
};
const step = (Math.PI * 2) / count;
// The part of the scroll that turns the wheel; the rest walks up to it and away.
const from = 0.13;
const to = 0.88;

const spokes = Array.from({ length: count * 2 }, (_, i) => {
  const rim = (i + 0.5) * (Math.PI / count);
  const hub = rim + (i % 4 < 2 ? 1.25 : -1.25);
  const round = (v: number) => v.toFixed(4);
  return `M${round(Math.sin(hub) * 0.05)} ${round(Math.cos(hub) * 0.05)}L${round(Math.sin(rim))} ${round(Math.cos(rim))}`;
}).join("");

/** One wheel, with a photograph from every country in its rim. */
export function Wheel({ lang }: { lang: Lang }) {
  const countries = countriesIn(lang);
  const say = words[lang];
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = track.current;
    if (!root || !allowsMotion()) return;
    const countries = countriesIn(lang);
    const find = <T extends Element>(name: string) => root.querySelector<T>(`[data-${name}]`)!;
    const stage = find<HTMLElement>("stage");
    const items = [...root.querySelectorAll<HTMLElement>("li")];
    const [outer, inner, hub] = root.querySelectorAll<SVGCircleElement>("circle");
    const lines = find<SVGPathElement>("spokes");
    const title = find<HTMLElement>("title");
    const end = find<HTMLElement>("end");
    const plate = find<HTMLElement>("plate");
    let shown = -1, size = 0;
    const visible = items.map(() => false);
    items.forEach((item) => { item.style.opacity = "0"; item.style.pointerEvents = "none"; });
    const motion = follow(root, (p) => {
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const phone = vw < 860;
      const w = phone ? vw * 0.84 : Math.min(vw * 0.46, vh * 0.74);
      const h = w * 0.75;
      const r = w * 6;
      const outerR = r + h * 0.6;
      const innerR = r - h * 0.62;
      const small = (Math.min(vw, vh - 90) * 0.47) / outerR;
      const close = smooth(0, from, p) * (1 - smooth(to, 0.98, p));
      const scale = small * Math.pow(1 / small, close);
      const travelled = (scale - small) / (1 - small);
      const x = vw / 2;
      const y = mix(vh / 2 + 34, vh * (phone ? 0.44 : 0.47) + r, travelled);
      const turn = clamp((p - from) / (to - from)) * (count - 1);
      const whole = Math.floor(turn);
      const position = whole + smooth(0.18, 0.82, turn - whole) - (1 - smooth(0, from, p)) * 4 + smooth(to, 1, p) * 5;
      if (w !== size) { size = w; items.forEach((item) => { item.style.width = `${w}px`; }); }
      items.forEach((item, i) => {
        const angle = (i - position) * step;
        const cx = x + Math.sin(angle) * r * scale;
        const cy = y - Math.cos(angle) * r * scale;
        const reach = w * scale;
        const seen = cx > -reach && cx < vw + reach && cy > -reach && cy < vh + reach;
        // Transparent, not hidden: every country stays reachable by keyboard.
        if (seen !== visible[i]) {
          visible[i] = seen;
          item.style.opacity = seen ? "1" : "0";
          item.style.pointerEvents = seen ? "auto" : "none";
        }
        if (!seen) return;
        item.style.transform = `translate(${cx - w / 2}px, ${cy - h / 2}px) rotate(${angle}rad) scale(${scale})`;
      });
      for (const [circle, radius] of [[outer, outerR], [inner, innerR], [hub, r * 0.05]] as const) {
        circle.setAttribute("cx", String(x));
        circle.setAttribute("cy", String(y));
        circle.setAttribute("r", String(radius * scale));
      }
      lines.setAttribute("transform", `translate(${x} ${y}) rotate(${(-position * 360) / count}) scale(${innerR * scale})`);
      lines.style.opacity = String(mix(0.75, 0.4, travelled));
      const before = 1 - smooth(0.01, 0.06, p);
      const after = smooth(0.94, 0.99, p);
      title.style.opacity = String(before);
      end.style.opacity = String(after);
      plate.style.opacity = String(smooth(0.95, 1, close));
      plate.style.visibility = close > 0.95 ? "visible" : "hidden";
      const active = clamp(Math.round(turn), 0, count - 1);
      if (active !== shown) {
        shown = active;
        plate.firstElementChild!.textContent = countries[active].name;
        plate.lastElementChild!.textContent = countries[active].headline;
      }
    });
    return motion.stop;
  }, [lang]);

  // Tabbing through the countries turns the wheel to each one.
  const turnTo = (index: number) => (event: FocusEvent) => {
    const root = track.current!;
    if (!event.currentTarget.matches(":focus-visible") || !allowsMotion()) return;
    const top = root.getBoundingClientRect().top + window.scrollY;
    const p = from + (index / (count - 1)) * (to - from);
    window.scrollTo({ top: top + p * (root.offsetHeight - window.innerHeight), behavior: "instant" });
  };

  return (
    <section ref={track} id="journey" className={styles.track}>
      <div data-stage className={styles.stage}>
        <div data-title className={styles.title}>
          <h2>{say.title}</h2>
          <p>{say.hint}</p>
        </div>
        <svg className={styles.rim} aria-hidden="true">
          <path data-spokes d={spokes} vectorEffect="non-scaling-stroke" />
          <circle />
          <circle />
          <circle />
        </svg>
        <ol className={styles.list}>
          {countries.map((country, index) => (
            <li key={country.slug}>
              <Link href={path(lang, `/journey/${country.slug}`)} onFocus={turnTo(index)}>
                <Image
                  src={photoSrc(country.slug, 0)}
                  alt=""
                  width={800}
                  height={600}
                  sizes={cropped(photoSrc(country.slug, 0), 4 / 3, 90, 48)}
                  style={{ objectPosition: country.photos[0].focus }}
                />
                <span>{country.name}</span>
              </Link>
            </li>
          ))}
        </ol>
        <div data-plate className={styles.plate} aria-hidden="true">
          <p />
          <p />
        </div>
        <div data-end className={styles.end}>
          <p>{count} {say.countries}</p>
          <p>
            {say.note}
          </p>
        </div>
      </div>
    </section>
  );
}
