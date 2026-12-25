import type { Metadata } from "next";
import { journeyCountries } from "@/content/journey";
import { getStory } from "@/content/stories";
import { site } from "@/content/site";
import { StoryCard } from "@/components/home/StoryCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Top Stories",
  description: `The ten most fully documented chapters of ${site.traveller}'s journey, each verified against the manuscript.`,
};

// The only ten countries with both a complete narrative summary and a
// page-verified manuscript citation (see the `source.pages` fields in
// journey.ts) — every other entry is either an unverified one-line teaser or
// (the nine Europe countries) has no sourced content yet.
const topStories = journeyCountries.filter((country) => country.summary && country.source?.pages);

export default function StoriesPage() {
  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.headline}>Ten stories, fully told.</h1>
        <p className={styles.lede}>
          The {topStories.length} countries written up in full from the pages of his book. For everywhere else he has
          ridden, open the full journey.
        </p>
      </section>
      <section className={styles.grid}>
        {topStories.map((country) => (
          <StoryCard key={country.slug} country={country} headline={getStory(country.slug)?.headline} />
        ))}
      </section>
    </>
  );
}
