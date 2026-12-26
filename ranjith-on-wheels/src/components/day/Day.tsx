"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { cover, days, faces, leaving } from "@/content/day";
import { photoSrc } from "@/content/journey";
import sizes from "@/content/photo-sizes.json";
import { to, type Lang } from "@/content/lang";
import { site } from "@/content/site";
import { allowsMotion, clamp, follow, mix, smooth, vars } from "@/lib/scroll";
import styles from "./Day.module.css";

type Point = [number, number];
const at = (r: number, degrees: number): Point => {
  const a = ((degrees - 90) * Math.PI) / 180;
  return [50 + (r * Math.cos(a)) / 12, 50 + (r * Math.sin(a)) / 12];
};
const polygon = (points: Point[], unit = "%") => `polygon(${points.map(([x, y]) => `${x.toFixed(2)}${unit} ${y.toFixed(2)}${unit}`).join(",")})`;

// The stone is 1200 units across; its middle face is an octagon of radius 262.
const TABLE = 262;
const octagon = Array.from({ length: 8 }, (_, i) => at(TABLE, 22.5 + 45 * i));
const facets = faces.map(([slug, photo, fx, fy, zoom = 1], i) => {
  const eighth = Math.floor(i / 3);
  const a = eighth * 45;
  const points = [
    [at(TABLE, a - 22.5), at(TABLE, a + 22.5), at(400, a)],
    [at(TABLE, a + 22.5), at(400, a), at(598, a + 22.5), at(400, a + 45)],
    [at(400, a), at(598, a - 22.5), at(598, a), at(598, a + 22.5)],
  ][i % 3];
  const xs = points.map(([x]) => x), ys = points.map(([, y]) => y);
  const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
  // The photograph is a square around the middle of the face, big enough to fill it however the stone is turned.
  const cx = xs.reduce((sum, each) => sum + each, 0) / xs.length, cy = ys.reduce((sum, each) => sum + each, 0) / ys.length;
  const side = 2.04 * Math.max(...points.map(([px, py]) => Math.hypot(px - cx, py - cy)));
  const src = photoSrc(slug, photo);
  const [pw, ph] = (sizes as unknown as Record<string, [number, number]>)[src];
  const iw = zoom * Math.max(1, pw / ph), ih = zoom * Math.max(1, ph / pw);
  // He is brought as near the middle as the edges of the photograph allow.
  const place = (long: number, at: number) => `${(clamp(0.5 - at * long, 1 - long, 0) * 100).toFixed(2)}%`;
  const away = ((a - 90 + (i % 3 === 1 ? 22.5 : 0)) * Math.PI) / 180;
  return {
    src,
    wide: pw, high: ph,
    // As large as it is really drawn: the stone is 82svh on a screen, 46svh on a phone.
    sizes: `(max-aspect-ratio: 1/1) ${Math.round(side * iw * 0.3)}vh, ${Math.round(side * iw * 0.82)}vh`,
    // The eighth that faces the words on this day; the last two wait for the end.
    lit: ((6 - eighth + 8) % 8) + 1,
    style: {
      left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`,
      clipPath: polygon(points.map(([px, py]) => [((px - x) / w) * 100, ((py - y) / h) * 100])),
      "--sw": `${(side / w) * 100}%`, "--sh": `${(side / h) * 100}%`, "--sx": `${((cx - side / 2 - x) / w) * 100}%`, "--sy": `${((cy - side / 2 - y) / h) * 100}%`,
      "--iw": `${iw * 100}%`, "--ih": `${ih * 100}%`, "--ix": place(iw, fx), "--iy": place(ih, fy),
      "--dx": Math.cos(away).toFixed(3), "--dy": Math.sin(away).toFixed(3), "--coal": `${11 + ((i * 7) % 5) * 5}%`,
    } as CSSProperties,
  };
});

// Where things are in the pictures, as fractions of them.
const FACE = { x: 0.567, y: 0.385, r: 0.38, ratio: 3840 / 2429 };
const HUB = { x: 0.777, y: 0.283 };

// In screens of scrolling.
const SUN = [1.5, 2.6], CUT = [3.7, 4.9], EACH = 1.15, FIRST = 4.75;
const LENGTH = FIRST + EACH * days.length;

export function Day({ lang }: { lang: Lang }) {
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = track.current;
    if (!root || !allowsMotion()) return;
    const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-part="${name}"]`)!;
    const [stage, lift, sun, picture, clock, stone] = ["stage", "lift", "sun", "picture", "clock", "stone"].map((name) => find(name));
    const items = [...root.querySelectorAll<HTMLElement>("[data-day]")];
    // Each value goes only to the part that uses it, so a phone restyles as little as it can.
    const part = (name: string) => root.querySelector<HTMLElement>(`.${styles[name]}`)!;
    const [setDawn, setCover, setStone, setDays, setStage] = [part("dawn"), part("cover"), stone, part("days"), stage].map((el) => vars(el));
    let shown = -2;

    const { stop } = follow(root, (p, x, y) => {
      const t = p * LENGTH;
      if (t > 0.02 && !stage.dataset.near) stage.dataset.near = "yes";
      const W = stage.clientWidth, H = stage.clientHeight;
      const dawn = smooth(0, SUN[0], t), open = smooth(SUN[0], SUN[1], t), cut = smooth(CUT[0], CUT[1], t);
      setDawn("--dawn", dawn); setDawn("--open", open);
      setCover("--name", smooth(SUN[0] + 0.45, SUN[1] + 0.1, t) - smooth(CUT[0] - 0.25, CUT[0] + 0.35, t));
      setCover("--says", smooth(SUN[1], SUN[1] + 0.4, t) - smooth(CUT[0] - 0.3, CUT[0] + 0.15, t));
      setStone("--facets", smooth(CUT[0] + 0.35, CUT[1] + 0.35, t));
      setStage("--x", x); setStage("--y", y);
      stage.dataset.scene = t < SUN[0] ? "dawn" : t < CUT[1] ? "cover" : "stone";

      stage.toggleAttribute("data-lifted", open === 1);
      if (t < SUN[1] + 0.1) {
        const minutes = Math.round(smooth(0.05, SUN[0] + 0.3, t) * 120);
        clock.textContent = `${4 + Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
      }
      // The sun climbs into the hub of the back wheel, then grows to fill the screen.
      const wheel = { x: lift.offsetLeft + lift.offsetWidth * HUB.x, y: lift.offsetTop + lift.offsetHeight * HUB.y };
      const sunY = mix(H * 1.12, wheel.y, smooth(0.25, SUN[0], t));
      sun.style.transform = `translate(${wheel.x}px, ${sunY}px)`;

      // The cover photograph: opened by the sun, then cut down to the middle face of the stone.
      const high = Math.max(H, W / FACE.ratio), wide = high * FACE.ratio;
      const left = clamp(W / 2 - wide * FACE.x, W - wide, 0), top = clamp(H * 0.42 - high * FACE.y, H - high, 0);
      const fx = left + wide * FACE.x, fy = top + high * FACE.y;
      const radius = (stone.offsetWidth * TABLE) / 1200;
      const scale = mix(1, radius / (high * FACE.r), cut);
      const cx = stone.offsetLeft + stone.offsetWidth / 2, cy = stone.offsetTop + stone.offsetHeight / 2;
      picture.style.setProperty("--left", `${left}px`);
      picture.style.setProperty("--top", `${top}px`);
      picture.style.setProperty("--high", `${high}px`);
      picture.style.visibility = t < SUN[0] || t > CUT[1] + 0.05 ? "hidden" : "visible";
      picture.style.transformOrigin = `${fx}px ${fy}px`;
      // The sun opens on his face, wherever the wheel is, and the photograph settles into place.
      const drift = 1 - smooth(0, 0.6, open);
      const dx = (wheel.x - left - wide * 0.5) * drift, dy = (sunY - fy) * drift;
      picture.style.transform = `translate(${(cx - fx) * cut + dx}px, ${(cy - fy) * cut + dy}px) scale(${scale})`;
      if (cut > 0) {
        const r = mix(Math.hypot(W, H) * 0.8, high * FACE.r, smooth(0, 0.6, cut));
        picture.style.clipPath = polygon(octagon.map(([ox, oy]) => [fx + ((ox - 50) / 50) * r * (600 / TABLE), fy + ((oy - 50) / 50) * r * (600 / TABLE)]), "px");
      } else picture.style.clipPath = open < 1 ? `circle(${Math.max(0, open * open * Math.hypot(W, H))}px at ${wheel.x - dx}px ${sunY - dy}px)` : "none";

      const day = t < CUT[0] + 0.7 ? -1 : clamp(Math.floor((t - FIRST) / EACH), 0, days.length - 1);
      const turn = clamp((t - FIRST) / EACH - 0.5, 0, days.length - 1);
      const whole = Math.floor(turn);
      setStone("--turn", whole + smooth(0.28, 0.72, turn - whole));
      setDays("--through", clamp((t - FIRST) / EACH - Math.max(day, 0)));
      if (day !== shown) {
        shown = day;
        stage.style.setProperty("--light", days[Math.max(day, 0)].light);
        stage.toggleAttribute("data-dark", Boolean(days[Math.max(day, 0)].dark));
        items.forEach((item) => item.toggleAttribute("data-on", Number(item.dataset.day) === day));
        stone.querySelectorAll<HTMLElement>("[data-lit]").forEach((facet) => {
          const lit = Number(facet.dataset.lit);
          facet.toggleAttribute("data-shining", lit <= day || day === days.length - 1);
          facet.toggleAttribute("data-now", lit === day);
        });
      }
    });
    return stop;
  }, []);

  return (
    <section ref={track} className={styles.track} style={{ "--length": LENGTH + 1 } as CSSProperties} aria-label={site.name}>
      <div data-part="stage" data-scene="dawn" className={styles.stage}>
        <div className={styles.dawn}>
          <div className={styles.sky} />
          <div className={styles.stars} />
          <p className={styles.clock} data-part="clock" aria-hidden="true">4:00</p>
          <div className={styles.sun} data-part="sun"><i /></div>
          <div className={styles.lift} data-part="lift">
            <Image src="/media/cut/lift.webp" alt={lang === "te" ? "సైకిల్‌ను తల మీదకు ఎత్తిన రంజిత్ నీడ" : "Silhouette of Ranjith lifting his bicycle over his head"} fill priority sizes="(max-aspect-ratio: 1/1) 100vw, 60vw" />
          </div>
          <p className={styles.leaving}>{leaving[lang]}</p>
        </div>

        <div className={styles.cover}>
          <div className={styles.picture} data-part="picture">
            <Image src="/media/story/portrait.jpg" alt={lang === "te" ? "గడ్డం కింద చేయి, వేళ్లలో చిన్న కెమెరాతో దూరంగా చూస్తున్న రంజిత్" : "Ranjith looking away, his chin on his hand and a small camera in his fingers"} width={3840} height={2426} sizes="(max-aspect-ratio: 1/1) 100svh, (max-aspect-ratio: 3/2) 160svh, 100vw" />
            <span className={styles.name} aria-hidden="true">{cover.name[lang]}</span>
            <Image src="/media/cut/portrait.webp" alt="" width={3840} height={2426} sizes="(max-aspect-ratio: 1/1) 100svh, (max-aspect-ratio: 3/2) 160svh, 100vw" />
            <span className={`${styles.name} ${styles.ghost}`} aria-hidden="true">{cover.name[lang]}</span>
          </div>
          <div className={styles.says}>
            <p><strong>{cover.line[lang]}</strong>{cover.small[lang]}</p>
            <p><strong>{site.latest.countryCount}</strong>{cover.count[lang]}</p>
          </div>
        </div>

        <div className={styles.life}>
          <div className={styles.stone} data-part="stone" aria-hidden="true">
            {/* Under the ring: Chrome drops the corners of its clip on large screens. */}
            <div className={styles.table}>
              <Image src="/media/story/portrait.jpg" alt="" width={3840} height={2426} sizes="(max-width: 860px) 100vw, 60vw" />
            </div>
            <div className={styles.ring}>
              {facets.map((facet) => (
                <span key={facet.src} className={styles.facet} data-lit={facet.lit} style={facet.style}>
                  <span className={styles.shot}><Image src={facet.src} alt="" width={facet.wide} height={facet.high} sizes={facet.sizes} /></span>
                </span>
              ))}
            </div>
          </div>
          <ol className={styles.days}>
            {days.map((day, i) => (
              <li key={day.id} data-day={i} data-dark={day.dark} style={{ "--letters": day.mark[lang].length } as CSSProperties}>
                {day.mark[lang] ? <p className={styles.mark}>{day.mark[lang]}</p> : null}
                {day.photo ? (
                  <div className={styles.memory}>
                    <Image src={day.photo.src} alt={day.photo.alt} fill sizes="(max-width: 860px) 50vw, 30vw" style={{ objectPosition: day.photo.focus }} />
                  </div>
                ) : null}
                <div className={styles.words}>
                  <h2>{day.title[lang]}</h2>
                  <p>{day.text[lang]}</p>
                  {i === days.length - 1 ? (
                    <Link href={to(lang, "/story")} className="button">{lang === "te" ? "పూర్తి కథ చదవండి" : "Read his whole story"}</Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
