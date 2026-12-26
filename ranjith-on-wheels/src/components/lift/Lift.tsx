"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Lang } from "@/content/lang";
import { bigName, headline, reels, type Reel } from "@/content/lift";
import { site } from "@/content/site";
import { allowsMotion, clamp, follow, smooth, vars } from "@/lib/scroll";
import styles from "./Lift.module.css";

const lines = Array.from({ length: 28 }, (_, i) => {
  const rim = (i * Math.PI) / 14, hub = rim + (i % 4 < 2 ? 0.9 : -0.9);
  const at = (a: number, r: number) => `${(100 + Math.sin(a) * r).toFixed(1)} ${(100 - Math.cos(a) * r).toFixed(1)}`;
  return [`M${at(hub, 7)}L${at(rim, 100)}`, `M${at(rim, 64)}L${at(rim, 100)}`];
});
// The front wheel keeps its spokes to the rim: its photographs are faces.
const spokes = { good: lines.map(([whole]) => whole).join(""), hard: lines.map(([, short]) => short).join("") };
const wrap = (n: number, size: number) => ((n % size) + size) % size;
// Degrees of dragging that bring the next photograph.
const PULL = 110;

function Wheel({ reel, lang, enter, onShot }: { reel: Reel; lang: Lang; enter: number; onShot: (index: number) => void }) {
  const button = useRef<HTMLButtonElement>(null);
  const report = useRef(onShot);
  useEffect(() => { report.current = onShot; });

  useEffect(() => {
    const wheel = button.current!;
    const shots = [...wheel.querySelectorAll<HTMLElement>("[data-shot]")];
    const lines = wheel.querySelector<SVGElement>("path")!;
    const count = shots.length;
    const moves = allowsMotion();
    // `now` is counted in photographs: 2.5 is half way from the third to the fourth.
    let now = moves ? -enter : 0, goal = 0, speed = 0, frame = 0, last = 0, told = 0;
    let held: { angle: number; travelled: number } | null = null, dragged = false, loaded = false;

    const load = () => {
      shots.forEach((shot) => shot.removeAttribute("data-wait"));
      loaded = true;
      sharpen(wrap(Math.round(now), count));
    };
    // Scrolling flies into the front wheel, so the photograph in it is fetched large enough for that.
    const sharpen = (index: number) => {
      if (loaded && reel.id === "hard" && moves) shots[index].querySelector("img")!.sizes = "(pointer: coarse) 70vh, 130vh";
    };
    const paint = () => {
      const base = Math.floor(now + 1e-6), part = now - base;
      shots.forEach((shot, i) => {
        const under = i === wrap(base, count), over = part > 0.002 && i === wrap(base + 1, count);
        shot.style.visibility = under || over ? "visible" : "hidden";
        shot.style.zIndex = over ? "2" : "1";
        // The next photograph is swept in by a turning spoke.
        const sweep = over ? `conic-gradient(#000 ${part * 360}deg, #0000 ${part * 360 + 1}deg)` : "none";
        shot.style.maskImage = sweep;
        shot.style.setProperty("-webkit-mask-image", sweep);
      });
      lines.style.transform = `rotate(${now * 360}deg)`;
      const front = wrap(Math.round(now), count);
      if (front !== told) { told = front; report.current(front); sharpen(front); }
    };
    const tick = (time: number) => {
      frame = 0;
      const step = Math.min(time - (last || time - 16), 50);
      last = time;
      if (!held) {
        const gap = goal - now;
        speed = 0;
        now = Math.abs(gap) < 0.001 ? goal : now + gap * (1 - Math.exp(-step / 420));
      }
      paint();
      if (held || now !== goal) wake(); else last = 0;
    };
    const wake = () => { frame ||= requestAnimationFrame(tick); };
    const angle = (event: PointerEvent) => {
      const box = wheel.getBoundingClientRect();
      return (Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2) * 180) / Math.PI;
    };
    const down = (event: PointerEvent) => {
      load();
      if (!moves || event.button) return;
      held = { angle: angle(event), travelled: 0 };
      dragged = false;
      wheel.setPointerCapture(event.pointerId);
      wake();
    };
    const move = (event: PointerEvent) => {
      if (!held) return;
      const next = angle(event);
      const turn = ((next - held.angle + 540) % 360) - 180;
      held.angle = next;
      held.travelled += Math.abs(turn);
      if (held.travelled > 6) dragged = true;
      speed = turn / PULL;
      now += turn / PULL;
    };
    const up = () => {
      if (!held) return;
      held = null;
      if (dragged) goal = Math.round(now + clamp(speed * 14, -3, 3));
      wake();
    };
    const click = () => {
      if (dragged) { dragged = false; return; }
      goal = Math.round(goal) + 1;
      if (!moves) now = goal;
      wake();
    };
    wheel.addEventListener("pointerdown", down);
    wheel.addEventListener("pointermove", move);
    wheel.addEventListener("pointerup", up);
    wheel.addEventListener("pointercancel", up);
    wheel.addEventListener("click", click);
    paint();
    const start = window.setTimeout(wake, 500);
    // The other photographs wait until the page itself has arrived.
    const rest = window.setTimeout(load, 1600);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(rest);
      cancelAnimationFrame(frame);
      wheel.removeEventListener("pointerdown", down);
      wheel.removeEventListener("pointermove", move);
      wheel.removeEventListener("pointerup", up);
      wheel.removeEventListener("pointercancel", up);
      wheel.removeEventListener("click", click);
    };
  }, [enter, reel.id]);

  return (
    <button ref={button} type="button" className={styles.wheel} data-reel={reel.id} aria-label={reel.spin[lang]}>
      <span className={styles.level}>
        {reel.shots.map((shot, i) => (
          <span key={shot.src} className={styles.shot} data-shot={i} data-wait={(i > 0 && i < reel.shots.length - 1) || undefined}>
            <Image src={shot.src} alt="" fill loading={i === 0 || i === reel.shots.length - 1 ? "eager" : "lazy"} fetchPriority={i ? "low" : "high"} draggable={false} sizes={reel.id === "good" ? "(max-aspect-ratio: 1/1) 70vw, 60vh" : "(max-aspect-ratio: 1/1) 70vw, 44vh"} style={{ objectPosition: shot.focus }} />
          </span>
        ))}
      </span>
      <svg viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true"><path d={spokes[reel.id]} /></svg>
    </button>
  );
}

/** He lifts his bicycle, and both of its wheels are full of his own life. */
export function Lift({ lang }: { lang: Lang }) {
  const track = useRef<HTMLElement>(null);
  const [shown, setShown] = useState([0, 0]);
  const [latest, setLatest] = useState<0 | 1>(0);
  const sky = reels[latest].shots[shown[latest]].sky;
  const turn = (which: 0 | 1) => (index: number) => {
    setShown((all) => (which ? [all[0], index] : [index, all[1]]));
    setLatest(which);
  };

  useEffect(() => {
    const root = track.current;
    if (!root || !allowsMotion()) return;
    const set = vars(root);
    return follow(root, (p, x, y) => {
      // Into the front wheel, and through it to the night he left.
      const into = smooth(0.08, 1, p);
      set("--zoom", Math.exp(into * into * Math.log(17)));
      set("--words", 1 - smooth(0.02, 0.3, p));
      set("--night", smooth(0.62, 0.94, p));
      set("--x", x); set("--y", y);
    }).stop;
  }, []);

  const caption = (which: 0 | 1) => (
    <p className={styles.caption} data-side={which ? "right" : "left"}>
      <strong>{reels[which].name[lang]}</strong>
      <span aria-live="polite">{reels[which].shots[shown[which]].say[lang]}</span>
    </p>
  );
  return (
    <section ref={track} className={styles.track} data-lift>
      <div className={styles.stage} style={{ "--sky1": sky[0], "--sky2": sky[1], "--sky3": sky[2] } as CSSProperties}>
        <div className={styles.name} aria-hidden="true">
          <span>{bigName[lang][0]}</span>
          <span>{bigName[lang][1]}</span>
        </div>
        <div className={styles.scene}>
          <Wheel reel={reels[0]} lang={lang} enter={1} onShot={turn(0)} />
          <Wheel reel={reels[1]} lang={lang} enter={1} onShot={turn(1)} />
          <Image className={styles.him} src="/media/cut/lift-rim.webp" alt={lang === "te" ? "సైకిల్‌ను తల మీదకు ఎత్తిన రంజిత్. రెండు చక్రాల్లో అతని ప్రయాణం ఫోటోలు." : "Ranjith lifting his bicycle over his head. Photographs of his journey fill both wheels."} width={1641} height={2600} priority draggable={false} sizes="(max-aspect-ratio: 1/1) 112vw, 180vh" />
          <div className={styles.night} />
        </div>
        <h1 className={styles.headline}>
          <span className="sr-only">{lang === "te" ? "రంజిత్ ఆన్ వీల్స్: " : `${site.name}: `}</span>
          <span data-side="left">{headline.lost[lang]}</span>{" "}
          <span data-side="right">{headline.found[lang]}</span>
        </h1>
        {caption(0)}
        {caption(1)}
      </div>
    </section>
  );
}
