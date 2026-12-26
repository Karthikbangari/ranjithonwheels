import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import hues from "./hues.json";
import { countries, photoSrc, regions } from "./journey";
import { countriesTe } from "./journey.te";
import { sourceIn } from "./lang";
import { life, lessons } from "./life";
import { honours, record, unsettled } from "./record";
import { honoursTe, recordTe, unsettledTe } from "./record.te";
import { film, honoured, moments, night, slices, strips, turn } from "./ride";
import { buildUpiUri } from "./support";

const onDisk = (src: string) => existsSync(join(process.cwd(), "public", src));
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });

describe("countries", () => {
  it("names 34 different countries, each with a region, a story and a source", () => {
    expect(new Set(countries.map((country) => country.slug)).size).toBe(34);
    for (const country of countries) {
      expect(regions.some((region) => region.id === country.region), country.slug).toBe(true);
      expect(country.story.join("").length, country.slug).toBeGreaterThan(60);
      expect(country.source, country.slug).toMatch(/own account|own videos/);
    }
  });

  it("has a real photograph on disk for every photo it lists", () => {
    for (const country of countries)
      country.photos.forEach((_, index) => expect(onDisk(photoSrc(country.slug, index)), `${country.slug} ${index + 1}`).toBe(true));
  });

  it("runs from India to the latest, each with its own colour", () => {
    expect(countries[0].slug).toBe("india");
    expect(countries[countries.length - 1].slug).toBe("united-arab-emirates");
    for (const country of countries) expect(hues, country.slug).toHaveProperty(country.slug);
  });
});

describe("Telugu", () => {
  const telugu = /[\u0c00-\u0c7f]/;
  it("tells every country, paragraph for paragraph, and translates its source", () => {
    for (const country of countries) {
      const te = countriesTe[country.slug];
      expect(te.name, country.slug).toMatch(telugu);
      expect(te.headline, country.slug).toMatch(telugu);
      expect(te.story.length, country.slug).toBe(country.story.length);
      expect(sourceIn("te", country.source), country.slug).not.toMatch(/own videos|summer|\bpp\b|January|August|September|October|November|December/);
    }
  });
  it("matches the English line for line everywhere else", () => {
    expect([recordTe.length, honoursTe.length, unsettledTe.length]).toEqual([record.length, honours.length, unsettled.length]);
    for (const { title, text } of life) for (const each of [title, ...text]) expect(each.te, each.en).toMatch(telugu);
    for (const { title, text } of lessons) expect(title.te + text.te).toMatch(telugu);
    const said = [...Object.values(turn), ...Object.values(film), ...Object.values(night), ...moments.flatMap((each) => [each.mark, each.ask, each.did, each.before.where, each.after.where, ...(each.lost ? [each.lost, each.found!] : [])]), ...slices.flatMap((each) => [each.title, each.text]), ...strips.flatMap(({ frames }) => frames.map((frame) => frame.say)), ...honoured.flatMap((each) => [each.title, each.text])];
    for (const each of said) if (!/^[₹\d]+$/.test(each.te)) expect(each.te).toMatch(telugu);
    for (const src of [...moments.flatMap((each) => [each.before.src, each.after.src]), ...slices.map((each) => each.src), ...strips.flatMap(({ frames }) => frames.map((frame) => photoSrc(frame.slug, frame.photo)))]) expect(onDisk(src), src).toBe(true);
  });
  // Numbers are facts, and a translation must not change them.
  it("keeps every number of the life story", () => {
    const numbers = (text: string) => (text.match(/\d+(,\d+)*/g) ?? []).sort();
    for (const { text } of life) for (const each of text) expect(numbers(each.te), each.en).toEqual(expect.arrayContaining(numbers(each.en)));
  });
});

describe("the whole site", () => {
  it("never links to YouTube or a social profile", () => {
    const offenders = files("src").filter(
      (file) => !file.endsWith(".test.ts") && /youtu\.?be|instagram\.com|x\.com|ytimg/i.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });
});

describe("UPI", () => {
  it("pays only the configured ID, and never a negative or fractional amount", () => {
    const params = (uri: string) => new URLSearchParams(uri.split("?")[1]);
    expect(params(buildUpiUri(500)).get("pa")).toBe("7020346416@ybl");
    expect(buildUpiUri(500)).not.toContain("+");
    expect(params(buildUpiUri(99.9)).get("am")).toBe("99");
    expect(params(buildUpiUri(-5)).has("am")).toBe(false);
  });
});
