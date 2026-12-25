import { geoMercator, type GeoProjection } from "d3-geo";
import type { Feature, FeatureCollection } from "geojson";

// ISO 3166-1 numeric codes, matched against the `id` field topojson-client
// carries onto each converted GeoJSON feature in countries-110m.json.
// Singapore and Bahrain have no entry: Natural Earth's 110m admin-0 dataset (the one
// bundled via world-atlas) drops them for being too small to resolve at that
// zoom level. findCountryFeature returns undefined for them, and callers fall
// back to centring on the country's own display anchor instead of an outline.
const ISO_NUMERIC_BY_SLUG: Record<string, string> = {
  india: "356",
  "sri-lanka": "144",
  vietnam: "704",
  cambodia: "116",
  thailand: "764",
  malaysia: "458",
  indonesia: "360",
  china: "156",
  japan: "392",
  "south-korea": "410",
  taiwan: "158",
  mongolia: "496",
  australia: "036",
  france: "250",
  switzerland: "756",
  germany: "276",
  austria: "040",
  italy: "380",
  slovenia: "705",
  croatia: "191",
  hungary: "348",
  slovakia: "703",
  "czech-republic": "203",
  romania: "642",
  serbia: "688",
  bulgaria: "100",
  greece: "300",
  turkey: "792",
  kuwait: "414",
  "saudi-arabia": "682",
  qatar: "634",
  "united-arab-emirates": "784",
};

// The dataset draws French Guiana as part of France. He rode in Europe only, so
// it must not turn red on the other side of the Atlantic.
function europeanFrance(france: Feature): Feature {
  if (france.geometry.type !== "MultiPolygon") return france;
  const coordinates = france.geometry.coordinates.filter((polygon) => polygon[0][0][0] > -20);
  return { ...france, geometry: { type: "MultiPolygon", coordinates } };
}

export function findCountryFeature(
  world: FeatureCollection,
  slug: string,
): Feature | undefined {
  const id = ISO_NUMERIC_BY_SLUG[slug];
  if (!id) return undefined;
  const match = world.features.find((candidate) => candidate.id === id);
  return slug === "france" && match ? europeanFrance(match) : match;
}

// Fits the target country's own outline tightly into the frame when we have
// one; otherwise centres a fixed, moderate zoom on its display anchor so the
// card still reads as "this place", not an empty rectangle.
export function computeCountryProjection(
  target: Feature | undefined,
  anchor: [number, number],
  width: number,
  height: number,
  padding = 28,
): GeoProjection {
  const projection = geoMercator();
  if (target) {
    projection.fitExtent(
      [
        [padding, padding],
        [width - padding, height - padding],
      ],
      target,
    );
  } else {
    projection.center(anchor).scale(width * 5).translate([width / 2, height / 2]);
  }
  return projection;
}
