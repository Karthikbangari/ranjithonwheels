"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { closer, places } from "@/content/closer";
import { photoSrc } from "@/content/journey";
import { countriesIn, type Lang } from "@/content/lang";
import sizes from "@/content/photo-sizes.json";
import { clamp, prepare } from "@/lib/scroll";
import styles from "./Closer.module.css";

/** A whole place with him small in it; one press glides in to his face. */
export function Closer({ lang }: { lang: Lang }) {
  const [at, setAt] = useState(0);
  const [near, setNear] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const countries = countriesIn(lang);
  const shown = places.map((place) => {
    const country = countries.find((each) => each.slug === place.slug)!;
    return { ...place, src: photoSrc(place.slug, place.photo), alt: country.photos[place.photo].alt, name: country.name };
  });

  // Where his face is on this screen depends on how the photograph is cropped by it.
  useEffect(() => {
    const box = stage.current!;
    const aim = () => {
      const W = box.clientWidth, H = box.clientHeight;
      box.querySelectorAll<HTMLElement>("[data-place]").forEach((view, i) => {
        const { src, at: [fx, fy], zoom } = { ...places[i], src: photoSrc(places[i].slug, places[i].photo) };
        const [w, h] = (sizes as unknown as Record<string, [number, number]>)[src];
        const fill = Math.max(W / w, H / h), wide = w * fill, high = h * fill;
        const x = (W - wide) * fx + wide * fx, y = (H - high) * fy + high * fy;
        // A narrow screen already shows him larger.
        const z = Math.max(1.8, zoom * Math.min(1, W / H / 1.2));
        view.style.setProperty("--tx", `${clamp(W / 2 - z * x, W - z * W, 0)}px`);
        view.style.setProperty("--ty", `${clamp(H * 0.42 - z * y, H - z * H, 0)}px`);
        view.style.setProperty("--z", String(z));
      });
    };
    aim();
    const watch = new ResizeObserver(aim);
    watch.observe(box);
    const ready = prepare(box);
    return () => { watch.disconnect(); ready(); };
  }, []);

  const go = (index: number) => { setNear(false); setAt(index); };
  return (
    <section className={styles.closer} id="closer" data-near={near || undefined}>
      <div ref={stage} className={styles.stage}>
        {shown.map((place, i) => (
          <figure key={place.src} data-place data-on={i === at || undefined}>
            <Image
              src={place.src} alt={place.alt} fill quality={85}
              sizes={near && i === at ? "(pointer: coarse) 260vw, 300vw" : "(max-aspect-ratio: 1/1) 200vh, 100vw"}
              style={{ objectPosition: `${place.at[0] * 100}% ${place.at[1] * 100}%` }}
            />
            <figcaption>{place.name}</figcaption>
          </figure>
        ))}
        {/* The whole photograph can be pressed; the button below says the same to everyone else. */}
        <span className={styles.press} aria-hidden="true" onClick={() => setNear(!near)} />
      </div>
      <div className={styles.words}>
        <h2 aria-live="polite">{(near ? closer.near : closer.far)[lang]}</h2>
        <div className={styles.controls}>
          <button type="button" className={styles.come} onClick={() => setNear(!near)}>{(near ? closer.back : closer.come)[lang]}</button>
          <div role="group" aria-label={closer.places[lang]}>
            {shown.map((place, i) => (
              <button key={place.slug} type="button" aria-pressed={i === at} onClick={() => go(i)}>{place.name}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
