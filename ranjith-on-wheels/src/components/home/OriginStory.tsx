import Image from "next/image";
import Link from "next/link";
import styles from "./OriginStory.module.css";

// CLAUDE.md §0 decision #16: the owner-supplied "original inspiration text",
// word for word, split into the three sentences it is already written in.
const beats = [
  "Ranjith did not set out to collect country names.",
  "He began with a bicycle, a personal reason to keep moving, and a belief that the road can connect people who may never share the same language.",
  "Every border since then has become part of one longer promise: keep going, keep learning and leave the road kinder than it was found.",
];

export function OriginStory() {
  return (
    <section className={styles.section} id="story">
      <div className={`${styles.copy} fade`}>
        <h2 className={styles.headline}>A promise can become a road.</h2>
        <div className={styles.beats}>
          {beats.map((beat) => (
            <p key={beat}>{beat}</p>
          ))}
          <Link href="/about" className={styles.link}>
            Read the full story
          </Link>
        </div>
      </div>
      <div className={styles.media}>
        <Image
          src="/media/journey/malaysia/cover.jpg"
          alt="Ranjith riding a loaded touring bicycle with arms outstretched down a farm track in Malaysia"
          fill
          sizes="100vw"
          className={styles.image}
        />
      </div>
    </section>
  );
}
