import type { Both } from "./lang";

// The hero. His own photograph shows what the headline says: he lifts a bicycle.
// The front wheel holds the hard days, the back wheel the good ones.
export const headline: { lost: Both; found: Both } = {
  lost: { en: "He lost his father.", te: "నాన్నను పోగొట్టుకున్నాడు." },
  found: { en: "Then he picked up a bicycle.", te: "తర్వాత సైకిల్‌ను ఎత్తుకున్నాడు." },
};
// Split so that he stands between the two halves.
export const bigName: Record<"en" | "te", [string, string]> = { en: ["RAN", "JITH"], te: ["రం", "జిత్"] };

// `sky` colours the whole screen from the top down while this photograph is up.
export type Shot = { src: string; focus: string; sky: [string, string, string]; say: Both };
export type Reel = { id: "hard" | "good"; name: Both; spin: Both; shots: Shot[] };

export const reels: [Reel, Reel] = [
  {
    id: "hard",
    name: { en: "The struggle", te: "కష్టం" },
    spin: { en: "Spin the front wheel", te: "ముందు చక్రం తిప్పండి" },
    shots: [
      { src: "/media/journey/japan/3.jpg", focus: "52% 30%", sky: ["#5b2467", "#cb452e", "#ffc877"], say: { en: "Falling snow, Japan", te: "కురుస్తున్న మంచు, జపాన్" } },
      { src: "/media/journey/indonesia/2.jpg", focus: "50% 40%", sky: ["#4d3208", "#a06a08", "#ffe27a"], say: { en: "Volcano smoke, Indonesia", te: "అగ్నిపర్వతం పొగ, ఇండోనేషియా" } },
      { src: "/media/story/tent-dog.jpg", focus: "62% 44%", sky: ["#26352b", "#5f7243", "#eadfb4"], say: { en: "A tent on bare ground, India", te: "మట్టి మీద డేరా, ఇండియా" } },
      { src: "/media/journey/mongolia/2.jpg", focus: "52% 62%", sky: ["#6b1f12", "#b94a18", "#ffc48a"], say: { en: "A dirt track, Mongolia", te: "మట్టి దారి, మంగోలియా" } },
      { src: "/media/journey/japan/5.jpg", focus: "56% 40%", sky: ["#16314f", "#3c6f98", "#dcebf3"], say: { en: "Cold road, Japan", te: "చలి దారి, జపాన్" } },
      { src: "/media/story/tired.jpg", focus: "52% 40%", sky: ["#123c31", "#2f7a4f", "#dff0b8"], say: { en: "A stop by the road, Malaysia", te: "దారి పక్కన విరామం, మలేషియా" } },
    ],
  },
  {
    id: "good",
    name: { en: "The joy", te: "ఆనందం" },
    spin: { en: "Spin the back wheel", te: "వెనక చక్రం తిప్పండి" },
    shots: [
      { src: "/media/journey/indonesia/1.jpg", focus: "44% 62%", sky: ["#0b2f73", "#1b6fb3", "#c9f3f2"], say: { en: "Above a crater lake, Indonesia", te: "అగ్నిపర్వత సరస్సు పైన, ఇండోనేషియా" } },
      { src: "/media/journey/japan/2.jpg", focus: "66% 40%", sky: ["#5e1650", "#c03d77", "#ffd3dc"], say: { en: "Cherry blossom, Japan", te: "చెర్రీ పూలు, జపాన్" } },
      { src: "/media/journey/india/11.jpg", focus: "50% 45%", sky: ["#6b3503", "#b56c05", "#ffeaa0"], say: { en: "Khardung La, India", te: "ఖర్దుంగ్ లా, ఇండియా" } },
      { src: "/media/journey/south-korea/3.jpg", focus: "50% 45%", sky: ["#6f1420", "#c7401c", "#ffcf9c"], say: { en: "Red flowers, South Korea", te: "ఎర్రటి పూలు, దక్షిణ కొరియా" } },
      { src: "/media/story/eiffel.jpg", focus: "62% 62%", sky: ["#2b2a63", "#6c5aa8", "#f6dfe0"], say: { en: "Friends in Paris, France", te: "పారిస్‌లో స్నేహితులు, ఫ్రాన్స్" } },
      { src: "/media/journey/united-arab-emirates/1.jpg", focus: "66% 45%", sky: ["#5c2410", "#bb5813", "#ffdc9a"], say: { en: "Desert highway, the Emirates", te: "ఎడారి రహదారి, ఎమిరేట్స్" } },
    ],
  },
];
