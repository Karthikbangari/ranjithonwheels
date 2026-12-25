import { describe, expect, it } from "vitest";
import { site } from "./site";
import { journeyCountries } from "./journey";

describe("journey content", () => {
  it("names 34 of the 36 countries he counts; the other two are an open question, never invented", () => {
    expect(site.countryCount).toBe(36);
    expect(journeyCountries).toHaveLength(34);
  });

  it("is numbered from 1 upward, skipping only 25 and 26", () => {
    const numbers = Array.from({ length: site.countryCount }, (_, index) => index + 1);
    expect(journeyCountries.map((country) => country.order)).toEqual(numbers.filter((n) => n !== 25 && n !== 26));
  });

  it("gives every country after the Czech Republic a vlog source, with distances that only ever climb", () => {
    const recent = journeyCountries.filter((country) => country.order > 24);
    for (const country of recent) {
      expect(country.source?.url, country.slug).toContain(country.vlog!.id);
      expect(country.videoUrl, country.slug).toBe(country.source?.url);
    }
    const distances = recent.flatMap((country) => country.vlog!.odometerKm ?? []);
    expect(distances).toEqual([...distances].sort((a, b) => a - b));
    expect(distances.at(-1)).toBe(site.distanceKm);
  });

  it("has a unique slug for every country", () => {
    const slugs = journeyCountries.map((country) => country.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("ends the route at the current country", () => {
    const last = journeyCountries[journeyCountries.length - 1];
    expect(last.name).toBe(site.latestCountry);
  });
});
