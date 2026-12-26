export const clamp = (v: number, low = 0, high = 1) => Math.min(high, Math.max(low, v));
export const smooth = (from: number, to: number, v: number) => {
  const t = clamp((v - from) / (to - from));
  return t * t * (3 - 2 * t);
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Sets custom properties, and only touches the page when one really changes. */
export function vars(...targets: HTMLElement[]) {
  const last: Record<string, string> = {};
  return (name: string, value: number) => {
    const text = value.toFixed(4);
    if (last[name] === text) return;
    last[name] = text;
    for (const target of targets) target.style.setProperty(name, text);
  };
}

/** Loads and decodes a section's photographs a screen before they are needed. */
export function prepare(root: HTMLElement, seenBy = root) {
  const near = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    near.disconnect();
    for (const img of root.querySelectorAll("img")) {
      img.loading = "eager";
      img.decode().catch(() => {});
    }
  }, { rootMargin: "100% 0px" });
  near.observe(seenBy);
  return () => near.disconnect();
}

/**
 * The one motion loop. It reads how far a tall section has been scrolled and
 * where the pointer is, eases both, and hands them to `draw`. The page itself
 * always scrolls natively. It sleeps when the section is off screen, and when
 * nothing moves, unless `draw` returns true to ask for another frame.
 */
export function follow(track: HTMLElement, draw: (p: number, x: number, y: number, now: number) => boolean | void) {
  const goal = { p: 0, x: 0, y: 0 };
  const now = { p: 0, x: 0, y: 0 };
  // A finger already scrolls smoothly; easing it as much as a mouse wheel would feel late.
  const lag = window.matchMedia("(pointer: coarse)").matches ? 55 : 130;
  const unprepare = prepare(track);
  let frame = 0;
  let near = false;
  let last = 0;
  const measure = () => {
    const box = track.getBoundingClientRect();
    goal.p = clamp(-box.top / Math.max(1, box.height - window.innerHeight));
  };
  const tick = (time: number) => {
    frame = 0;
    // By elapsed time, so a slow screen arrives as soon as a fast one.
    const ease = 1 - Math.exp(-Math.min(time - last || 16, 250) / lag);
    last = time;
    let moving = false;
    for (const key of ["p", "x", "y"] as const) {
      const gap = goal[key] - now[key];
      if (Math.abs(gap) > 0.0004) { now[key] += gap * ease; moving = true; } else now[key] = goal[key];
    }
    const more = draw(now.p, now.x, now.y, time);
    if (near && (moving || more)) frame = requestAnimationFrame(tick);
  };
  const wake = () => { if (near && !frame) frame = requestAnimationFrame(tick); };
  const onScroll = () => { measure(); wake(); };
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      goal.x = (event.clientX / window.innerWidth) * 2 - 1;
      goal.y = (event.clientY / window.innerHeight) * 2 - 1;
    }
    wake();
  };
  const seen = new IntersectionObserver(([entry]) => {
    const arrived = entry.isIntersecting && !near;
    near = entry.isIntersecting;
    if (arrived) { measure(); now.p = goal.p; wake(); }
  }, { rootMargin: "10% 0px" });
  seen.observe(track);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("pointermove", onPointer, { passive: true });
  measure();
  return {
    wake,
    stop() {
      cancelAnimationFrame(frame);
      seen.disconnect();
      unprepare();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
    },
  };
}

export const allowsMotion = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
