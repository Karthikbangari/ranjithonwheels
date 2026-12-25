import Image from "next/image";
import { site } from "@/content/site";
import { socialLinks } from "@/content/socials";
import styles from "./FinaleSection.module.css";

// The last screen, and the one solid field of colour on the site: where the
// ride goes next, and how to go with it.
export function FinaleSection() {
  return (
    <section className={styles.section} id="finale">
      <div className={styles.copy}>
        <h2 className={styles.headline}>
          Next, {site.nextCountry}. Then the long road to {site.destination.name}.
        </h2>
        <p className={styles.next}>{site.countryCount} countries so far. Ride along for the next one.</p>
        {socialLinks.length > 0 ? (
          <div className={styles.socials}>
            {socialLinks.map((social) => (
              <a key={social.id} href={social.url} rel="me noreferrer" className={styles.social}>
                <strong>{social.label}</strong>
                <span>{social.description}</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
      <div className={styles.media}>
        <Image
          src="/media/hero/finale.jpg"
          alt="Ranjith's loaded touring bicycle by the roadside with the Indian flag, mountains behind"
          fill
          sizes="(max-width: 899px) 100vw, 50vw"
          className={styles.image}
        />
      </div>
    </section>
  );
}
