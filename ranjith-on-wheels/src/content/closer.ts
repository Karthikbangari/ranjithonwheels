import type { Both } from "./lang";

// Wide photographs in which he is small. `at` is his face, across and down;
// `zoom` is how far to go in. These have the most real detail of all his
// photographs, which is what lets them open this far.
export const places = [
  { slug: "mongolia", photo: 0, at: [0.557, 0.63], zoom: 3.1 },
  { slug: "vietnam", photo: 0, at: [0.447, 0.61], zoom: 3.2 },
  { slug: "sri-lanka", photo: 0, at: [0.49, 0.5], zoom: 3 },
];

export const closer = {
  far: { en: "The world is big.", te: "ప్రపంచం చాలా పెద్దది." },
  near: { en: "There he is.", te: "అదిగో, అక్కడే ఉన్నాడు." },
  come: { en: "Come closer", te: "దగ్గరికి రండి" },
  back: { en: "Step back", te: "దూరం నుంచి చూడండి" },
  places: { en: "Places", te: "ప్రదేశాలు" },
} satisfies Record<string, Both>;
