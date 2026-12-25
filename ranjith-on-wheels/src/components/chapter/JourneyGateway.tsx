import Link from "next/link";
import { journeyCountries } from "@/content/journey";
import { site } from "@/content/site";
import { arc, landPaths, project, worldProjection } from "@/lib/chapterGeo";
import { MapScroll } from "./MapScroll";
import styles from "./Gateway.module.css";

const WIDTH = 1600;
const HEIGHT = 800;

// Where a name sits beside its marker when the default (to the right) would
// run into a neighbour.
const LABEL_AT: Record<string, [dx: number, dy: number, anchor: "start" | "middle" | "end"]> = {
  china: [-12, 4, "end"],
  "south-korea": [0, 26, "middle"],
  taiwan: [12, 12, "start"],
  thailand: [-12, 4, "end"],
  vietnam: [12, -6, "start"],
  cambodia: [10, 18, "start"],
  malaysia: [-12, 2, "end"],
  singapore: [-12, 10, "end"],
  indonesia: [12, 12, "start"],
};

// Page 4 — the chapter gateway on /journey. A plain world map: the whole
// route ridden so far, in red, ending where he is today, with a dashed
// line on to his stated destination — the ride isn't finished. Every country is a
// link into its chapter; the full keyboard-accessible list of every country sits
// right below this, in JourneyArchive.
//
// The line is drawn between display anchors, so it is indicative until GPX
// data exists (CLAUDE.md §1) — the caption says so.
export function JourneyGateway() {
  const projection = worldProjection(WIDTH, HEIGHT);
  const land = landPaths(projection, WIDTH, HEIGHT);
  const points = journeyCountries.map((country) => project(projection, country.displayAnchor));
  const legs = journeyCountries
    .slice(1)
    .map((country, index) => arc(projection, journeyCountries[index].displayAnchor, country.displayAnchor));
  const ahead = arc(projection, journeyCountries[journeyCountries.length - 1].displayAnchor, site.destination.anchor);
  const [aheadX, aheadY] = project(projection, site.destination.anchor);

  return (
    <section className={styles.gateway} id="chapter-gateway" aria-labelledby="gateway-heading">
      <div className={styles.copy}>
        <div>
          <h2 className={styles.h2} id="gateway-heading">
            The road so far.
          </h2>
        </div>
        <dl className={styles.figures}>
          <div>
            <dt>Ridden</dt>
            <dd>
              {site.distanceKm.toLocaleString("en-US")}
              <small>+ km</small>
            </dd>
          </div>
          <div>
            <dt>Countries</dt>
            <dd>{site.countryCount}</dd>
          </div>
        </dl>
      </div>

      <MapScroll className={styles.mapScroll}>
        <div className={styles.mapWrap}>
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className={styles.svg}
            role="group"
            aria-label="World map of the journey. Every country is a link to its chapter."
          >
            <g className={styles.land} aria-hidden="true">
              {land.map((d, index) => (
                <path key={index} d={d} />
              ))}
            </g>
            <g fill="none" strokeLinecap="round" aria-hidden="true">
              {legs.map((d, index) => (
                <path key={index} d={d} stroke="var(--route)" strokeWidth={2.5} />
              ))}
              <path d={ahead} stroke="var(--support)" strokeWidth={2.5} strokeDasharray="4 10" />
              <circle cx={aheadX} cy={aheadY} r={5} fill="var(--white)" stroke="var(--support)" strokeWidth={3} />
            </g>
            {journeyCountries.map((country, index) => {
              const [x, y] = points[index];
              const [dx, dy, anchor] = LABEL_AT[country.slug] ?? [12, 4, "start"];
              return (
                <Link
                  key={country.slug}
                  href={`/journey/${country.slug}`}
                  data-dot
                  data-slug={country.slug}
                  className={`${styles.marker} ${country.chapter === "europe" || country.chapter === "gulf" ? styles.crowded : ""}`}
                  aria-label={`Chapter ${country.order}: ${country.name}`}
                >
                  <circle className={styles.hit} cx={x} cy={y} r={16} />
                  <circle className={styles.core} cx={x} cy={y} r={5} />
                  <text className={styles.label} x={x + dx} y={y + dy} textAnchor={anchor}>
                    {country.order}. {country.name}
                  </text>
                </Link>
              );
            })}
          </svg>
        </div>
      </MapScroll>
      <p className={styles.caption}>Red is ridden. Dashed blue is the road to {site.destination.name}. Lines join country to country and are indicative, not the exact track.</p>
    </section>
  );
}
