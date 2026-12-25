"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import { prefersReducedMotion } from "@/lib/motion";
import styles from "./RideGlobe.module.css";

export type GlobeStop = { slug: string; name: string; number: number; anchor: [number, number]; km?: number };

type RideGlobeProps = {
  dots: number[];
  stops: GlobeStop[];
  destination: [number, number];
  // The finished globe as server-rendered SVG, shown until the canvas draws.
  children: ReactNode;
};

const RAD = Math.PI / 180;
const OPENING_MS = 5200;
const STEP_MS = 700;

// Looks slightly south of a stop's own latitude, so Europe and Australia both
// stay in view as the globe turns.
const viewFrom = ([lon, lat]: [number, number]): [number, number] => [lon, lat * 0.72];

// The ride as a globe. Every dot is land; the dots of a country turn red when
// the ride reaches it. The slider rides the route, dragging turns the globe.
// It draws only when something changes, so there is no idle animation loop.
export function RideGlobe({ dots, stops, destination, children }: RideGlobeProps) {
  const last = stops.length - 1;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useRef(last);
  const centre = useRef<[number, number]>(viewFrom(stops[last].anchor));
  const frame = useRef(0);
  const [stop, setStop] = useState(last);
  const [ready, setReady] = useState(false);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvas.clientWidth;
    if (size === 0) return;
    if (canvas.width !== Math.round(size * ratio)) {
      canvas.width = Math.round(size * ratio);
      canvas.height = Math.round(size * ratio);
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, size, size);

    const css = getComputedStyle(canvas);
    const land = css.getPropertyValue("--globe-land").trim();
    const red = css.getPropertyValue("--route").trim();
    const blue = css.getPropertyValue("--support").trim();
    const radius = size / 2 - 4;
    const middle = size / 2;
    const [lon0, lat0] = centre.current;
    const sin0 = Math.sin(lat0 * RAD);
    const cos0 = Math.cos(lat0 * RAD);
    const dotSize = Math.max(1, size / 330);

    context.beginPath();
    context.arc(middle, middle, radius, 0, Math.PI * 2);
    context.fillStyle = css.getPropertyValue("--globe-sea").trim();
    context.fill();

    for (const ridden of [false, true]) {
      context.beginPath();
      for (let i = 0; i < dots.length; i += 3) {
        const reached = dots[i + 2] >= 0 && dots[i + 2] <= progress.current + 0.001;
        if (reached !== ridden) continue;
        const lat = (dots[i + 1] / 10) * RAD;
        const turn = (dots[i] / 10 - lon0) * RAD;
        const depth = sin0 * Math.sin(lat) + cos0 * Math.cos(lat) * Math.cos(turn);
        if (depth < 0.04) continue;
        const x = middle + radius * Math.cos(lat) * Math.sin(turn);
        const y = middle - radius * (cos0 * Math.sin(lat) - sin0 * Math.cos(lat) * Math.cos(turn));
        const r = dotSize * (0.55 + depth * 0.75);
        context.moveTo(x + r, y);
        context.arc(x, y, r, 0, Math.PI * 2);
      }
      context.fillStyle = ridden ? red : land;
      context.fill();
    }

    const projection = geoOrthographic()
      .rotate([-lon0, -lat0])
      .scale(radius)
      .translate([middle, middle])
      .clipAngle(90);
    const path = geoPath(projection, context);
    const whole = Math.min(Math.floor(progress.current), last);
    const part = progress.current - whole;
    const line = stops.slice(0, whole + 1).map((item) => item.anchor);
    const here: [number, number] =
      part > 0 && whole < last ? geoInterpolate(stops[whole].anchor, stops[whole + 1].anchor)(part) : stops[whole].anchor;
    line.push(here);

    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = Math.max(1.6, size / 300);
    context.strokeStyle = red;
    context.beginPath();
    path({ type: "LineString", coordinates: line });
    context.stroke();

    // The road he hasn't ridden yet.
    if (whole === last) {
      context.strokeStyle = blue;
      context.setLineDash([2, 8]);
      context.beginPath();
      path({ type: "LineString", coordinates: [here, destination] });
      context.stroke();
      context.setLineDash([]);
    }

    const [x, y] = projection(here) ?? [-99, -99];
    const facing =
      sin0 * Math.sin(here[1] * RAD) + cos0 * Math.cos(here[1] * RAD) * Math.cos((here[0] - lon0) * RAD) > 0;
    if (facing) {
      context.beginPath();
      context.arc(x, y, Math.max(6, size / 80), 0, Math.PI * 2);
      context.fillStyle = "#fff";
      context.fill();
      context.lineWidth = Math.max(3, size / 170);
      context.strokeStyle = red;
      context.stroke();
    }
  }, [destination, dots, last, stops]);

  const travel = useCallback(
    (to: number, duration: number) => {
      cancelAnimationFrame(frame.current);
      const from = progress.current;
      const turn = geoInterpolate(centre.current, viewFrom(stops[to].anchor));
      const start = performance.now();
      const direct = Math.abs(to - from) <= 1;
      const tick = (now: number) => {
        const t = Math.min(Math.max((now - start) / duration, 0), 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
        progress.current = from + (to - from) * eased;
        if (direct || duration === STEP_MS) {
          centre.current = turn(eased);
        } else {
          const index = Math.min(Math.floor(progress.current), last - 1);
          centre.current = viewFrom(
            geoInterpolate(stops[index].anchor, stops[index + 1].anchor)(progress.current - index),
          );
        }
        setStop(Math.round(progress.current));
        draw();
        if (t < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [draw, last, stops],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = new ResizeObserver(() => draw());
    resize.observe(canvas);

    // One ride along the whole route when the page opens, then it rests.
    frame.current = requestAnimationFrame(() => {
      if (!prefersReducedMotion()) {
        progress.current = 0;
        centre.current = viewFrom(stops[0].anchor);
        travel(last, OPENING_MS);
      }
      draw();
      setReady(true);
    });
    return () => {
      cancelAnimationFrame(frame.current);
      resize.disconnect();
    };
  }, [draw, last, stops, travel]);

  const choose = (to: number) => {
    if (prefersReducedMotion()) {
      cancelAnimationFrame(frame.current);
      progress.current = to;
      centre.current = viewFrom(stops[to].anchor);
      setStop(to);
      draw();
    } else {
      setStop(to);
      travel(to, STEP_MS);
    }
  };

  const grab = useRef<{ x: number; y: number } | null>(null);
  const current = stops[stop];

  return (
    <div className={styles.globe}>
      <div className={styles.stage}>
        <div className={`${styles.still} ${ready ? styles.stillHidden : ""}`}>{children}</div>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          aria-hidden="true"
          onPointerDown={(event) => {
            cancelAnimationFrame(frame.current);
            progress.current = stop;
            grab.current = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
            draw();
          }}
          onPointerMove={(event) => {
            if (!grab.current) return;
            const scale = 130 / event.currentTarget.clientWidth;
            centre.current = [
              centre.current[0] - (event.clientX - grab.current.x) * scale,
              Math.max(-60, Math.min(60, centre.current[1] + (event.clientY - grab.current.y) * scale)),
            ];
            grab.current = { x: event.clientX, y: event.clientY };
            draw();
          }}
          onPointerUp={() => (grab.current = null)}
          onPointerCancel={() => (grab.current = null)}
        />
      </div>

      <div className={styles.controls}>
        <div className={styles.readout}>
          <span className={styles.number}>{current.number}</span>
          <Link href={`/journey/${current.slug}`} className={styles.place}>
            {current.name}
          </Link>
          {current.km ? <span className={styles.km}>{current.km.toLocaleString("en-US")} km</span> : null}
        </div>
        <input
          type="range"
          className={styles.range}
          min={0}
          max={last}
          step={1}
          value={stop}
          style={{ "--at": `${(stop / last) * 100}%` } as React.CSSProperties}
          onChange={(event) => choose(Number(event.target.value))}
          aria-label="Ride the route, country by country"
          aria-valuetext={`${current.name}, country ${current.number}`}
        />
        <div className={styles.ends}>
          <span>{stops[0].name}</span>
          <span>Slide to ride, drag to turn. Route is indicative.</span>
          <span>Today</span>
        </div>
      </div>
    </div>
  );
}
