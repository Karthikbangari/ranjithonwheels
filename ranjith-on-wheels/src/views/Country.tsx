import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal/Reveal";
import hues from "@/content/hues.json";
import { photoSrc } from "@/content/journey";
import { countriesIn, sourceIn, to, type Lang } from "@/content/lang";
import sizes from "@/content/photo-sizes.json";
import { siteUrl } from "@/content/site";
import styles from "./styles/country.module.css";

const words = {
  en: { km: "kilometres", places: "Places along the way", photos: "Photographs", more: "More countries", next: "Next", on: "The road goes on", help: "Help him ride it", back: (name: string) => `Back to ${name}`, all: "All countries" },
  te: { km: "కిలోమీటర్లు", places: "దారిలోని ఊళ్లు", photos: "ఫోటోలు", more: "మరిన్ని దేశాలు", next: "తర్వాత", on: "దారి ఇంకా ఉంది", help: "సాయం చేయండి", back: (name: string) => `వెనక్కి, ${name}`, all: "అన్ని దేశాలు" },
};

export function CountryView({ lang, slug }: { lang: Lang; slug: string }) {
  const countries = countriesIn(lang);
  const at = countries.findIndex((country) => country.slug === slug);
  const country = countries[at];
  const [previous, next] = [countries[at - 1], countries[at + 1]];
  const [cover, ...gallery] = country.photos;
  // Three or more photographs taken on an upright phone share one row, and a wide one keeps its own.
  const shape = (index: number) => { const [w, h] = (sizes as unknown as Record<string, [number, number]>)[photoSrc(slug, index + 1)]; return w / h; };
  const uprights = gallery.filter((_, index) => shape(index) < 0.6).length > 2;
  const onward = next ?? countries[0];
  const say = words[lang];
  const hue = (hues as Record<string, number>)[slug];
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: say.all, item: siteUrl + to(lang, "/journey") },
      { "@type": "ListItem", position: 2, name: country.name, item: siteUrl + to(lang, `/journey/${slug}`) },
    ],
  };
  return (
    <div className="hued" style={{ "--h": hue } as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <Reveal key={slug} title={country.name} line={country.headline} photo={{ src: photoSrc(slug, 0), alt: cover.alt, focus: cover.focus }} hue={hue} />

      <section className={styles.story} data-facts={Boolean(country.km)}>
        {country.km ? (
          <div className={styles.facts}>
            <p className={styles.km}>
              {country.km.toLocaleString("en-US")} <span>{say.km}</span>
            </p>
            <ol aria-label={say.places}>
              {country.via?.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ol>
          </div>
        ) : null}
        <div className={styles.text}>
          {country.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className={styles.source}>{sourceIn(lang, country.source)}</p>
        </div>
      </section>

      <section className={styles.gallery} data-uprights={uprights || undefined} aria-label={say.photos}>
        {gallery.map((photo, index) => {
          const src = photoSrc(slug, index + 1);
          const [width, height] = (sizes as unknown as Record<string, [number, number]>)[src];
          return (
            <div key={src} className="drift" style={{ "--ratio": width / height } as CSSProperties}>
              <Image src={src} alt={photo.alt} width={width} height={height} sizes={`(max-width: 860px) 100vw, ${gallery.length === 1 || width / height > 1.7 ? 100 : uprights ? 38 : 66}vw`} />
            </div>
          );
        })}
      </section>

      <nav className={`dark ${styles.next}`} aria-label={say.more} style={{ "--h": (hues as Record<string, number>)[onward.slug] } as CSSProperties}>
        <Link href={to(lang, next ? `/journey/${next.slug}` : "/support")} className={styles.onward}>
          <Image src={photoSrc(onward.slug, 0)} alt="" fill sizes="(max-aspect-ratio: 1/1) 120svh, 100vw" style={{ objectPosition: onward.photos[0].focus }} />
          <span>
            {next ? say.next : say.on}
            <strong>{next?.name ?? say.help}</strong>
          </span>
        </Link>
        <p>
          {previous ? <Link href={to(lang, `/journey/${previous.slug}`)} className="link">{say.back(previous.name)}</Link> : null}
          <Link href={to(lang, "/journey")} className="link">{say.all}</Link>
        </p>
      </nav>
    </div>
  );
}
