"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { countries as route, photoSrc, type Region } from "@/content/journey";
import { countriesIn, regionsIn, sourceIn, to, type Lang } from "@/content/lang";
import { mapPoints, mapSize } from "@/content/map";
import styles from "./WorldMap.module.css";

const words = {
  en: {
    legend: "Look closer at one part of the world",
    all: "The whole ride",
    km: "km ridden here. ",
    step: (name: string) => `Step into ${name}`,
    back: "Previous country",
    on: "Next country",
    note: "The line joins the countries in the order he reached them. It is not his exact track, and it includes sea and air crossings. National borders are left out on purpose.",
  },
  te: {
    legend: "ప్రపంచంలో ఒక భాగాన్ని దగ్గరగా చూడండి",
    all: "మొత్తం యాత్ర",
    km: "కి.మీ. ఇక్కడ తొక్కాడు. ",
    step: (name: string) => `${name} కథలోకి వెళ్లండి`,
    back: "ముందు దేశం",
    on: "తర్వాతి దేశం",
    note: "అతను దేశాలకు చేరిన వరుసలో ఈ గీత వాటిని కలుపుతుంది. ఇది అతని కచ్చితమైన దారి కాదు. సముద్ర, విమాన ప్రయాణాలూ ఇందులో ఉన్నాయి. దేశాల సరిహద్దులను కావాలనే గీయలేదు.",
  },
};

const points = route.map((country) => mapPoints[country.slug]);

// A soft curve through the points, in the order he rode.
function curve(line: [number, number][]) {
  return line.reduce((path, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [px, py] = line[i - 1];
    const bend = i % 2 ? 0.14 : -0.14;
    const cx = (px + x) / 2 + (y - py) * bend;
    const cy = (py + y) / 2 - (x - px) * bend;
    return `${path}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x} ${y}`;
  }, "");
}

function frame(region: Region | "all") {
  if (region === "all") return { zoom: 1, x: 0, y: 0 };
  const own = points.filter((_, i) => route[i].region === region);
  const xs = own.map(([x]) => x);
  const ys = own.map(([, y]) => y);
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const zoom = Math.min(9, 0.74 * Math.min(mapSize.width / (right - left + 24), mapSize.height / (bottom - top + 24)));
  const hold = (centre: number, size: number) => Math.min(0, Math.max(size * (1 - zoom), size / 2 - centre * zoom));
  return { zoom, x: hold((left + right) / 2, mapSize.width), y: hold((top + bottom) / 2, mapSize.height) };
}

export function WorldMap({ lang }: { lang: Lang }) {
  const countries = countriesIn(lang);
  const regions = regionsIn(lang);
  const say = words[lang];
  const [active, setActive] = useState(route.length - 1);
  const [region, setRegion] = useState<Region | "all">("all");
  const country = countries[active];
  const view = useMemo(() => frame(region), [region]);

  const go = (index: number) => {
    setActive(index);
    if (region !== "all") setRegion(countries[index].region);
  };

  return (
    <div className={styles.map}>
      <fieldset className={styles.regions}>
        <legend className="sr-only">{say.legend}</legend>
        {[{ id: "all" as const, name: say.all }, ...regions].map(({ id, name }) => (
          <label key={id}>
            <input
              type="radio"
              name="region"
              checked={region === id}
              onChange={() => {
                setRegion(id);
                if (id !== "all") setActive(countries.findIndex((each) => each.region === id));
              }}
            />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>

      <div className={styles.window}>
        <div
          className={styles.sheet}
          style={
            {
              "--zoom": view.zoom,
              transform: `translate(${(view.x / mapSize.width) * 100}%, ${(view.y / mapSize.height) * 100}%) scale(${view.zoom})`,
            } as CSSProperties
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a static vector file; there is nothing to optimise */}
          <img src="/map/land.svg" alt="" fetchPriority="high" width={mapSize.width} height={mapSize.height} />
          <svg viewBox={`0 0 ${mapSize.width} ${mapSize.height}`} aria-hidden="true">
            <path className={styles.route} d={curve(points)} />
            <path className={styles.ridden} d={curve(points.slice(0, active + 1))} />
          </svg>
          {countries.map((each, index) => (
            <button
              key={each.slug}
              type="button"
              className={styles.point}
              style={{ left: `${(points[index][0] / mapSize.width) * 100}%`, top: `${(points[index][1] / mapSize.height) * 100}%` }}
              aria-pressed={index === active}
              aria-label={each.name}
              // Choosing a point always moves closer, so crowded ones spread out.
              onClick={() => {
                setActive(index);
                setRegion(each.region);
              }}
            >
              <span>{each.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.card} aria-live="polite">
        <div className={styles.photo}>
          <Image
            key={country.slug}
            src={photoSrc(country.slug, 0)}
            alt={country.photos[0].alt}
            fill
            sizes="(max-width: 860px) 100vw, 34vw"
            style={{ objectPosition: country.photos[0].focus }}
          />
        </div>
        <div className={styles.about}>
          <h2>{country.name}</h2>
          <p>{country.headline}</p>
          <p className={styles.source}>
            {country.km ? `${country.km.toLocaleString("en-US")} ${say.km}` : ""}
            {sourceIn(lang, country.source)}
          </p>
          <Link href={to(lang, `/journey/${country.slug}`)} className="link">
            {say.step(country.name)}
          </Link>
          <div className={styles.steps}>
            <button type="button" disabled={active === 0} onClick={() => go(active - 1)}>
              {say.back}
            </button>
            <button type="button" disabled={active === countries.length - 1} onClick={() => go(active + 1)}>
              {say.on}
            </button>
          </div>
        </div>
      </div>
      <p className={styles.note}>
        {say.note}
      </p>
    </div>
  );
}
