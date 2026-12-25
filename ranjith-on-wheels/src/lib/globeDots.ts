// The dotted globe's land, sampled at build time from the same world topology
// every other map uses. Each dot is [longitude × 10, latitude × 10, stop], where
// `stop` is the position in the route of the country the dot falls in, or -1.
// The globe can then turn a country red the moment the ride reaches it.
import { geoBounds, geoContains, geoOrthographic, geoPath } from "d3-geo";
import type { Feature } from "geojson";
import { journeyCountries } from "@/content/journey";
import { countryFeature, world, type LonLat } from "./chapterGeo";

const STEP = 2.1;
let cache: number[] | null = null;

export function globeDots(): number[] {
  if (cache) return cache;
  const stopById = new Map(
    journeyCountries.map((country, index) => [String(countryFeature(country.slug)?.id), index] as const),
  );
  const shapes = world().features.map((shape: Feature) => ({
    shape,
    bounds: geoBounds(shape),
    stop: shape.id === undefined ? -1 : (stopById.get(String(shape.id)) ?? -1),
  }));

  const franceStop = journeyCountries.findIndex((country) => country.slug === "france");
  const dots: number[] = [];
  for (let lat = -56; lat <= 80; lat += STEP) {
    const lonStep = STEP / Math.cos((lat * Math.PI) / 180);
    for (let lon = -180; lon < 180; lon += lonStep) {
      const hit = shapes.find(({ shape, bounds: [[west, south], [east, north]] }) => {
        if (lat < south || lat > north) return false;
        const inLon = west <= east ? lon >= west && lon <= east : lon >= west || lon <= east;
        return inLon && geoContains(shape, [lon, lat]);
      });
      if (!hit) continue;
      // French Guiana belongs to France in the dataset, not to the ride.
      const overseas = hit.stop === franceStop && lon < -20;
      dots.push(Math.round(lon * 10), Math.round(lat * 10), overseas ? -1 : hit.stop);
    }
  }
  cache = dots;
  return dots;
}

// The finished globe as plain SVG paths: what a visitor sees before the script
// runs, or without it.
export function globeStill(centre: LonLat, route: LonLat[], size = 600) {
  const projection = geoOrthographic()
    .rotate([-centre[0], -centre[1]])
    .scale(size / 2 - 4)
    .translate([size / 2, size / 2])
    .clipAngle(90);
  const path = geoPath(projection).digits(0);
  const visible = geoPath(projection);
  const dots = globeDots();
  let land = "";
  let ridden = "";
  for (let i = 0; i < dots.length; i += 3) {
    const point: LonLat = [dots[i] / 10, dots[i + 1] / 10];
    if (!visible({ type: "Point", coordinates: point })) continue;
    const [x, y] = projection(point)!;
    const mark = `M${Math.round(x)} ${Math.round(y)}h0`;
    if (dots[i + 2] >= 0) ridden += mark;
    else land += mark;
  }
  return { land, ridden, route: path({ type: "LineString", coordinates: route }) ?? "" };
}
