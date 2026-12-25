import { site } from "@/content/site";
import { journeyCountries } from "@/content/journey";
import { globeDots, globeStill } from "@/lib/globeDots";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RideGlobe, type GlobeStop } from "./RideGlobe";
import styles from "./HeroJourney.module.css";

const stops: GlobeStop[] = journeyCountries.map((country) => ({
  slug: country.slug,
  name: country.name,
  number: country.order,
  anchor: country.displayAnchor,
  km: country.vlog?.odometerKm,
}));

// The first screen: the whole ride, as something you can hold and turn. Every
// figure reads from site.ts.
export function HeroJourney() {
  const [lon, lat] = stops[stops.length - 1].anchor;
  const still = globeStill([lon, lat * 0.72], stops.map((stop) => stop.anchor));

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.copy}>
        <h1 className={styles.headline}>
          <span className={styles.figure}>{site.distanceKm.toLocaleString("en-US")} km</span> by bicycle. Still riding.
        </h1>
        <p className={styles.lede}>
          {site.traveller} has been on the road for {site.years} years and {site.countryCount} countries. Today he is in{" "}
          {site.latestCity ?? site.latestCountry}. {site.nextCountry} is next, and {site.destination.name} is where this
          road is heading.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="/support">Support the ride</ButtonLink>
          <ButtonLink href={site.latestVlog.url} variant="secondary">
            Watch VLOG-{site.latestVlog.number}
          </ButtonLink>
        </div>
      </div>

      <RideGlobe dots={globeDots()} stops={stops} destination={site.destination.anchor}>
        <svg
          viewBox="0 0 600 600"
          role="img"
          aria-label={`Globe showing the route from India to ${site.latestCountry}`}
          fill="none"
          strokeLinecap="round"
        >
          <circle cx="300" cy="300" r="296" fill="var(--globe-sea)" />
          <path d={still.land} stroke="var(--globe-land)" strokeWidth="4" />
          <path d={still.ridden} stroke="var(--route)" strokeWidth="4" />
          <path d={still.route} stroke="var(--route)" strokeWidth="2" />
        </svg>
      </RideGlobe>
    </section>
  );
}
