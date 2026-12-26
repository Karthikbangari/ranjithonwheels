import type { CSSProperties } from "react";
import { Archive, type Print } from "@/components/archive/Archive";
import { Reveal } from "@/components/reveal/Reveal";
import { photoSrc } from "@/content/journey";
import { countriesIn, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import sizes from "@/content/photo-sizes.json";
import styles from "./styles/plain.module.css";

export function ArchiveView({ lang }: { lang: Lang }) {
  const page = pages.archive;
  const prints: Print[] = countriesIn(lang).flatMap((country) =>
    country.photos.map((photo, index) => {
      const src = photoSrc(country.slug, index);
      const [width, height] = (sizes as unknown as Record<string, [number, number]>)[src];
      return { src, alt: photo.alt, width, height, country: country.name, slug: country.slug, region: country.region };
    }),
  );
  return (
    <div className="dark" style={{ "--h": page.hue } as CSSProperties}>
      <Reveal title={page.title[lang]} line={page.line[lang]} photo={page.photo} hue={page.hue} />
      <section className={styles.room}>
        <Archive prints={prints} lang={lang} />
      </section>
    </div>
  );
}
