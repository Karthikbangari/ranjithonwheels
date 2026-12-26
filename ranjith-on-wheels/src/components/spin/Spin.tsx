"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Lang } from "@/content/lang";
import { site } from "@/content/site";
import { count, spin, TURN, turnsInAll } from "@/content/spin";
import { allowsMotion } from "@/lib/scroll";
import styles from "./Spin.module.css";

const spokes = Array.from({ length: 32 }, (_, i) => {
  const rim = (i * Math.PI) / 16, hub = rim + (i % 4 < 2 ? 1.1 : -1.1);
  const at = (a: number, r: number) => `${(100 + Math.sin(a) * r).toFixed(1)} ${(100 - Math.cos(a) * r).toFixed(1)}`;
  return `M${at(hub, 7)}L${at(rim, 88)}`;
}).join("");

// In turns, and turns a second. A tap gives a good push; nobody can go faster than a real wheel.
const PUSH = 1.6, FASTEST = 5, SLOWS = 0.42;

/** The visitor turns a wheel by hand, and learns how far his distance is. */
export function Spin({ lang }: { lang: Lang }) {
  const button = useRef<HTMLButtonElement>(null);
  const metres = useRef<HTMLSpanElement>(null);
  const left = useRef<HTMLSpanElement>(null);
  const told = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const wheel = button.current!, turning = wheel.querySelector<SVGElement>("g")!;
    const moves = allowsMotion();
    let turns = 0, speed = 0, frame = 0, last = 0, before = 0, dragged = false;
    let held: { angle: number; time: number; travelled: number } | null = null;

    const paint = () => {
      turning.style.transform = `rotate(${(turns % 1) * 360}deg)`;
      metres.current!.textContent = count(lang, Math.floor(turns * TURN));
      left.current!.textContent = count(lang, Math.max(0, turnsInAll - Math.floor(turns)));
    };
    const settle = () => {
      const far = count(lang, Math.floor(turns * TURN));
      told.current!.textContent = `${spin.you[lang]}: ${far} ${spin.m[lang]}. ${left.current!.textContent} ${spin.left[lang]}.`;
    };
    const tick = (time: number) => {
      frame = 0;
      const step = Math.min(time - (last || time - 16), 50) / 1000;
      last = time;
      if (!held) {
        turns = Math.max(0, turns + speed * step);
        speed *= Math.exp(-step * SLOWS);
        if (Math.abs(speed) < 0.03 || (turns === 0 && speed < 0)) speed = 0;
      }
      paint();
      if (held || speed) wake(); else { last = 0; settle(); }
    };
    const wake = () => { frame ||= requestAnimationFrame(tick); };
    const limit = (v: number) => Math.min(FASTEST, Math.max(-FASTEST, v));
    const angle = (event: PointerEvent) => {
      const box = wheel.getBoundingClientRect();
      return Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2) / (2 * Math.PI);
    };
    const down = (event: PointerEvent) => {
      if (!moves || event.button) return;
      held = { angle: angle(event), time: event.timeStamp, travelled: 0 };
      dragged = false;
      before = speed;
      speed = 0;
      wheel.setPointerCapture(event.pointerId);
      wake();
    };
    const move = (event: PointerEvent) => {
      if (!held) return;
      const next = angle(event), turn = ((next - held.angle + 1.5) % 1) - 0.5;
      const step = Math.max(event.timeStamp - held.time, 1) / 1000;
      held = { angle: next, time: event.timeStamp, travelled: held.travelled + Math.abs(turn) };
      if (held.travelled > 0.02) dragged = true;
      speed = limit(speed * 0.6 + (turn / step) * 0.4);
      turns = Math.max(0, turns + turn);
    };
    const up = (event: PointerEvent) => {
      if (!held) return;
      // Held still before letting go: the wheel stays where it was put.
      if (event.timeStamp - held.time > 90) speed = 0;
      held = null;
      wake();
    };
    const click = () => {
      if (dragged) { dragged = false; return; }
      if (moves) { speed = limit(Math.max(before, 0) + PUSH); before = 0; wake(); } else { turns += 1; paint(); settle(); }
    };
    wheel.addEventListener("pointerdown", down);
    wheel.addEventListener("pointermove", move);
    wheel.addEventListener("pointerup", up);
    wheel.addEventListener("pointercancel", up);
    wheel.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(frame);
      wheel.removeEventListener("pointerdown", down);
      wheel.removeEventListener("pointermove", move);
      wheel.removeEventListener("pointerup", up);
      wheel.removeEventListener("pointercancel", up);
      wheel.removeEventListener("click", click);
    };
  }, [lang]);

  return (
    <section className={styles.spin} id="your-turn">
      <div className={styles.words}>
        <h2>{spin.title[lang]}</h2>
        <p className={styles.ask}>{spin.ask[lang]}</p>
        <dl className={styles.race}>
          <div data-you>
            <dt>{spin.you[lang]}</dt>
            <dd><span ref={metres}>0</span> <small>{spin.m[lang]}</small></dd>
          </div>
          <div>
            <dt>{spin.him[lang]}</dt>
            <dd>{count(lang, site.latest.distanceKm)} <small>{spin.km[lang]}</small></dd>
          </div>
        </dl>
        <p className={styles.left}><span ref={left}>{count(lang, turnsInAll)}</span> {spin.left[lang]}</p>
        <p className={styles.proof}>{spin.proof[lang]}</p>
        <p className={styles.count}>{spin.count[lang]}</p>
        <p ref={told} className="sr-only" aria-live="polite" />
      </div>
      <button ref={button} type="button" className={styles.wheel} aria-label={spin.wheel[lang]}>
        <span className={styles.view}>
          <Image src="/media/story/bicycle.jpg" alt={spin.alt[lang]} fill draggable={false} sizes="(max-aspect-ratio: 1/1) 118vw, 125vh" />
        </span>
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle className={styles.tyre} cx="100" cy="100" r="94" />
          <g>
            <path d={spokes} />
            <circle className={styles.tread} cx="100" cy="100" r="98.2" />
            {/* The valve: the one thing that shows a full turn. */}
            <path className={styles.valve} d="M100 5V19" />
          </g>
          <circle className={styles.hub} cx="100" cy="100" r="7.5" />
        </svg>
      </button>
    </section>
  );
}
