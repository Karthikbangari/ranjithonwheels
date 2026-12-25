import type { Metadata } from "next";
import { journeyCountries } from "@/content/journey";
import { resolveMedia } from "@/lib/media";
import { site } from "@/content/site";
import { JourneyGateway } from "@/components/chapter/JourneyGateway";
import { JourneyArchive } from "@/components/journey/JourneyArchive";
import styles from "@/components/journey/JourneyArchive.module.css";

export const metadata: Metadata = {
  title: "The Journey",
  description: `Every country in ${site.traveller}'s ${site.distanceKm.toLocaleString()}+ kilometre ride, in order.`,
};

export default function JourneyPage() {
  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.headline}>Every country, in the order he rode them.</h1>
        <p className={styles.lede}>
          {site.distanceKm.toLocaleString()}+ kilometres and {site.countryCount} countries, by his own count.{" "}
          {journeyCountries.length} of them have a chapter here so far.
        </p>
      </section>
      <JourneyGateway />
      <JourneyArchive
        photographed={journeyCountries.filter((country) => resolveMedia(country).hero).map((country) => country.slug)}
      />
    </>
  );
}
