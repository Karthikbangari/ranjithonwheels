import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { WorldMap } from "@/components/map/WorldMap";
import { Reveal } from "@/components/reveal/Reveal";
import hues from "@/content/hues.json";
import { cropped } from "@/lib/photo";
import { photoSrc } from "@/content/journey";
import { countriesIn, regionsIn, to, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import styles from "./styles/journey.module.css";

export function Journey({ lang }: { lang: Lang }) {
  const page = pages.journey;
  return (
    <>
      <Reveal title={page.title[lang]} line={page.line[lang]} photo={page.photo} hue={page.hue} />
      <section className={`dark ${styles.map}`}>
        <WorldMap lang={lang} />
      </section>
      {regionsIn(lang).map((region) => (
        <section key={region.id} className={styles.region}>
          <h2>{region.name}</h2>
          <ul>
            {countriesIn(lang)
              .filter((country) => country.region === region.id)
              .map((country) => (
                <li key={country.slug} style={{ "--h": (hues as Record<string, number>)[country.slug] } as CSSProperties}>
                  <Link href={to(lang, `/journey/${country.slug}`)}>
                    <div className={`drift ${styles.photo}`}>
                      <Image src={photoSrc(country.slug, 0)} alt="" fill sizes={cropped(photoSrc(country.slug, 0), 1.33, 92, 36)} style={{ objectPosition: country.photos[0].focus }} />
                    </div>
                    <div className={styles.name}>
                      <h3>{country.name}</h3>
                      <p>{country.headline}</p>
                    </div>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}
