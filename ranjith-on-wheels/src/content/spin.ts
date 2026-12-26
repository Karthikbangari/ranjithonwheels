import type { Both, Lang } from "./lang";
import { site } from "./site";

// "Your turn": the visitor turns a wheel by hand and finds out how far his
// distance really is. Only arithmetic on `site.latest`; nothing here is a claim
// about his own tyres. A touring wheel rolls about 2.1 metres in one turn.
export const TURN = 2.1;
const metres = site.latest.distanceKm * 1000;
export const turnsInAll = Math.round(metres / TURN);
const days = Math.floor(turnsInAll / 86400);
// Round the Earth at the equator: 40,075 km.
const earths = (site.latest.distanceKm / 40075).toFixed(1);
export const count = (lang: Lang, n: number) => n.toLocaleString(lang === "te" ? "en-IN" : "en-GB");

export const spin = {
  title: { en: "Your turn", te: "ఇప్పుడు మీ వంతు" },
  ask: { en: "Spin the wheel. Each turn carries a touring bicycle about 2.1 metres.", te: "చక్రం తిప్పండి. ఒక్కో చుట్టుకు సైకిల్ సుమారు 2.1 మీటర్లు ముందుకు వెళ్తుంది." },
  wheel: { en: "Spin the wheel", te: "చక్రం తిప్పండి" },
  you: { en: "You", te: "మీరు" },
  him: { en: "Him", te: "అతను" },
  m: { en: "m", te: "మీ" },
  km: { en: "km", te: "కి.మీ" },
  left: { en: "turns still to go", te: "చుట్లు ఇంకా మిగిలాయి" },
  proof: {
    en: `At one turn every second, without sleep, his distance would take you ${days} days. It is ${earths} times around the Earth.`,
    te: `సెకనుకు ఒక చుట్టు చొప్పున, నిద్ర లేకుండా తిప్పినా, అతని దూరానికి మీకు ${days} రోజులు పడుతుంది. అది భూమి చుట్టూ ${earths} సార్లు తిరిగినంత.`,
  },
  count: { en: `His own count, ${site.latest.asOf}: more than ${count("en", site.latest.distanceKm)} km.`, te: `అతని సొంత లెక్క, 2026 డిసెంబర్: ${count("te", site.latest.distanceKm)} కి.మీ పైగా.` },
  alt: { en: "His loaded bicycle parked on grass under a blue sky, an Indian flag flying from the back", te: "నీలి ఆకాశం కింద గడ్డి మీద నిలిపిన అతని సామాను నిండిన సైకిల్, వెనక ఎగురుతున్న భారత జెండా" },
} satisfies Record<string, Both>;
