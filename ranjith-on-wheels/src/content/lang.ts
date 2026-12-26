import { countries, regions, type Country, type Region } from "./journey";
import { countriesTe, regionsTe } from "./journey.te";

// Two languages, two sets of addresses: English at /…, Telugu at /te/….
export type Lang = "en" | "te";
export type Both = Record<Lang, string>;
export const to = (lang: Lang, path: string) => (lang === "en" ? path : `/te${path === "/" ? "" : path.replace(/^\/#/, "#")}`);
export const alternates = (lang: Lang, path: string) => ({
  canonical: to(lang, path),
  languages: { en: to("en", path), te: to("te", path) },
});

const telugu: Country[] = countries.map((country) => ({ ...country, ...countriesTe[country.slug] }));
export const countriesIn = (lang: Lang) => (lang === "en" ? countries : telugu);
export const regionsIn = (lang: Lang): { id: Region; name: string }[] =>
  lang === "en" ? regions : regions.map(({ id }) => ({ id, name: regionsTe[id] }));

// "His own videos, August 2026" and "His own account" in either language.
const months: Record<string, string> = { January: "జనవరి", August: "ఆగస్టు", September: "సెప్టెంబర్", October: "అక్టోబర్", November: "నవంబర్", December: "డిసెంబర్" };
export function sourceIn(lang: Lang, source: string) {
  if (lang === "en") return `From ${source.replace(/^His/, "his")}.`;
  const te = source
    .replace(/His own account and videos/, "అతను స్వయంగా చెప్పినది, అతని సొంత వీడియోలు")
    .replace(/His own account/, "అతను స్వయంగా చెప్పినది")
    .replace(/His own videos/, "అతని సొంత వీడియోలు")
    .replace(/summer (\d+)/, "$1 వేసవి")
    .replace(/([A-Z][a-z]+) (20\d\d)/g, (all, month, year) => (months[month] ? `${year} ${months[month]}` : all))
    .replace(/ and (?=20)/, ", ");
  return `ఆధారం: ${te}.`;
}
