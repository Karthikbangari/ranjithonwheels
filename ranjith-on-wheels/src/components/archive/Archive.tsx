"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import type { Region } from "@/content/journey";
import { regionsIn, to, type Lang } from "@/content/lang";
import styles from "./Archive.module.css";

const words = {
  en: { legend: "Show photographs from", all: "Everything", one: "Photograph", back: "Previous", on: "Next", close: "Close" },
  te: { legend: "ఎక్కడి ఫోటోలు చూడాలి", all: "అన్నీ", one: "ఫోటో", back: "ముందుది", on: "తర్వాతిది", close: "మూసేయండి" },
};

export type Print = { src: string; alt: string; width: number; height: number; country: string; slug: string; region: Region };

/** Every photograph on the site, whole and uncropped, hung in rows. */
export function Archive({ prints, lang }: { prints: Print[]; lang: Lang }) {
  const say = words[lang];
  const [region, setRegion] = useState<Region | "all">("all");
  const [open, setOpen] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = prints.filter((print) => region === "all" || print.region === region);
  const print = shown[open] ?? shown[0];
  const step = (by: number) => setOpen((open + by + shown.length) % shown.length);

  return (
    <>
      <fieldset className={styles.filter}>
        <legend className="sr-only">{say.legend}</legend>
        {[{ id: "all" as const, name: say.all }, ...regionsIn(lang)].map(({ id, name }) => (
          <label key={id}>
            <input type="radio" name="wing" checked={region === id} onChange={() => { setRegion(id); setOpen(0); }} />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
      <ul className={styles.wall}>
        {shown.map((each, index) => (
          <li key={each.src} style={{ "--ratio": each.width / each.height } as CSSProperties}>
            <button type="button" onClick={() => { setOpen(index); dialog.current?.showModal(); }}>
              <Image
                src={each.src}
                alt={each.alt}
                width={each.width}
                height={each.height}
                sizes={`(max-width: 860px) 90vw, ${each.width / each.height > 2 ? 92 : 66}vw`}
                loading={index < 2 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
              />
              <span>{each.country}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label={say.one}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className={styles.sheet}>
          <div className={styles.picture}>
            <Image key={print.src} src={print.src} alt={print.alt} fill sizes="100vw" />
          </div>
          <div className={styles.caption}>
            <p lang="en">{print.alt}</p>
            <Link href={to(lang, `/journey/${print.slug}`)} className="link">
              {print.country}
            </Link>
            <button type="button" onClick={() => step(-1)}>{say.back}</button>
            <button type="button" onClick={() => step(1)}>{say.on}</button>
            <button type="button" onClick={() => dialog.current?.close()}>{say.close}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
