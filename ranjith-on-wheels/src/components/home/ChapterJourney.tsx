import Image from "next/image";
import Link from "next/link";
import { storiesWithCountry } from "@/content/stories";
import { fallbackPhotoFor } from "@/content/fallbackPhotos";
import { resolveMedia } from "@/lib/media";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Rail } from "@/components/ui/Rail";
import styles from "./ChapterJourney.module.css";

// The ten countries written up in full from the book manuscript. Every word is
// already in stories.ts; nothing is written fresh here.
export function ChapterJourney() {
  return (
    <section className={`${styles.section} fade`} id="chapters" aria-labelledby="chapters-heading">
      <Rail
        label="Stories from the book"
        heading={
          <h2 className={styles.headline} id="chapters-heading">
            Ten countries, told in full.
          </h2>
        }
      >
        {storiesWithCountry.map(({ story, country }) => {
          const photo = resolveMedia(country).hero ?? fallbackPhotoFor(country.order);
          const signature = story.moments.find((moment) => moment.beat === "signature") ?? story.moments[0];
          return (
            <li key={story.slug} className={styles.slide}>
              <Link href={`/journey/${story.slug}`} className={styles.link}>
                <div className={styles.media}>
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 899px) 86vw, 560px" className={styles.image} />
                </div>
                <div className={styles.copy}>
                  <p className={styles.country}>
                    <span>{country.order}</span> {country.name}
                  </p>
                  <h3 className={styles.title}>{story.headline}</h3>
                  <p className={styles.text}>{signature.text}</p>
                  <span className={styles.open}>Open the chapter →</span>
                </div>
              </Link>
            </li>
          );
        })}
      </Rail>
      <div className={styles.closing}>
        <ButtonLink href="/journey" variant="secondary">
          See every country
        </ButtonLink>
      </div>
    </section>
  );
}
