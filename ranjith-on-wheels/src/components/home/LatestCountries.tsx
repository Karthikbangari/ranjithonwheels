import Image from "next/image";
import Link from "next/link";
import { journeyCountries } from "@/content/journey";
import { Rail } from "@/components/ui/Rail";
import styles from "./LatestCountries.module.css";

// The newest stretch of the ride, newest first: every country after the Czech
// Republic, each with the vlog that announced it.
const latest = journeyCountries.filter((country) => country.order > 24 && country.vlog).reverse();

export function LatestCountries() {
  return (
    <section className={`${styles.section} fade`} id="latest" aria-labelledby="latest-heading">
      <Rail
        label="Latest countries"
        heading={
          <>
            <h2 className={styles.headline} id="latest-heading">
              Romania to Dubai, ten countries later.
            </h2>
            <p className={styles.lede}>The newest stretch of road, told in the vlogs he posted along the way.</p>
          </>
        }
      >
        {latest.map(({ slug, name, order, vlog, coverImage, coverAlt, videoUrl }) => (
          <li key={slug} className={styles.card}>
            <a href={videoUrl} className={styles.media} target="_blank" rel="noreferrer">
              <Image src={coverImage} alt={coverAlt} fill sizes="(max-width: 640px) 84vw, 440px" className={styles.image} />
              <span className={styles.watch}>Watch VLOG-{vlog!.number}</span>
            </a>
            <div className={styles.row}>
              <h3 className={styles.name}>
                <Link href={`/journey/${slug}`}>
                  <span className={styles.number}>{order}</span> {name}
                </Link>
              </h3>
              {vlog!.odometerKm ? (
                <span className={styles.km}>{vlog!.odometerKm.toLocaleString("en-US")} km</span>
              ) : null}
            </div>
          </li>
        ))}
      </Rail>
    </section>
  );
}
